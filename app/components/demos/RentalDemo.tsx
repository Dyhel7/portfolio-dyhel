"use client";

import { useState } from "react";
import CyberText from "../CyberText";
import DemoFrame from "./DemoFrame";
import styles from "./rental-demo.module.css";

type Status = "Awaiting deposit" | "Confirmed" | "Rented out";

type Booking = {
  id: number;
  unit: string;
  name: string;
  from: number;
  to: number;
  status: Status;
};

type View =
  | { kind: "idle" }
  | { kind: "draft"; unit: string; from: number; to: number }
  | { kind: "booking"; id: number }
  | { kind: "notice"; title: string; text: string; alarm?: boolean };

/* Enam hari, supaya tiap kotak tetap cukup lebar untuk jari di HP. */
const days = ["Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const units = [
  { code: "A7III-01", name: "Sony A7 III", rate: 250_000 },
  { code: "A7III-02", name: "Sony A7 III", rate: 250_000 },
  { code: "R6-01", name: "Canon EOS R6", rate: 300_000 },
  { code: "2470-01", name: "Sony 24-70mm GM", rate: 175_000 },
];

/* Data karangan, sama seperti data contoh di aplikasinya. */
const sampleBookings: Booking[] = [
  { id: 1, unit: "A7III-01", name: "Andi", from: 0, to: 1, status: "Rented out" },
  { id: 2, unit: "A7III-02", name: "Citra", from: 3, to: 5, status: "Awaiting deposit" },
  { id: 3, unit: "R6-01", name: "Bunga", from: 2, to: 3, status: "Confirmed" },
  { id: 4, unit: "2470-01", name: "Dimas", from: 4, to: 5, status: "Confirmed" },
];

const statuses: Status[] = ["Awaiting deposit", "Confirmed", "Rented out"];

const rupiah = (value: number) => `Rp${value.toLocaleString("en-US")}`;

const rangeText = (from: number, to: number) =>
  from === to ? days[from] : `${days[from]}–${days[to]}`;

function priceOf(code: string, from: number, to: number) {
  const rate = units.find((unit) => unit.code === code)?.rate ?? 0;
  const length = to - from + 1;
  const total = rate * length;
  return { length, total, deposit: Math.ceil(total / 2) };
}

export default function RentalDemo() {
  const [bookings, setBookings] = useState(sampleBookings);
  const [view, setView] = useState<View>({ kind: "idle" });
  const [nextId, setNextId] = useState(sampleBookings.length + 1);

  const draft = view.kind === "draft" ? view : null;
  const selected =
    view.kind === "booking"
      ? bookings.find((booking) => booking.id === view.id)
      : undefined;

  /* Aturan yang sama dengan trigger database Satzu: satu unit, satu penyewa. */
  function propose(unit: string, from: number, to: number) {
    const clash = bookings.find(
      (booking) =>
        booking.unit === unit && booking.from <= to && booking.to >= from,
    );

    setView(
      clash
        ? {
            kind: "notice",
            alarm: true,
            title: "Booking rejected",
            text: `${clash.name} has ${unit} for ${rangeText(clash.from, clash.to)}. Try another unit or date.`,
          }
        : { kind: "draft", unit, from, to },
    );
  }

  function pickDay(unit: string, day: number) {
    const extending = draft?.unit === unit && draft.from === draft.to;

    if (!extending) propose(unit, day, day);
    else if (draft.from === day) setView({ kind: "idle" });
    else propose(unit, Math.min(draft.from, day), Math.max(draft.to, day));
  }

  function pickBooking(booking: Booking) {
    if (draft?.unit === booking.unit) {
      propose(
        booking.unit,
        Math.min(draft.from, booking.from),
        Math.max(draft.to, booking.to),
      );
    } else {
      setView({ kind: "booking", id: booking.id });
    }
  }

  function create() {
    if (!draft) return;
    const { unit, from, to } = draft;
    setBookings((current) => [
      ...current,
      { id: nextId, unit, from, to, name: "You", status: "Awaiting deposit" },
    ]);
    setView({ kind: "booking", id: nextId });
    setNextId(nextId + 1);
  }

  function setStatus(booking: Booking, status: Status) {
    setBookings((current) =>
      current.map((item) =>
        item.id === booking.id ? { ...item, status } : item,
      ),
    );
  }

  function release(booking: Booking, title: string, text: string) {
    setBookings((current) => current.filter((item) => item.id !== booking.id));
    setView({ kind: "notice", title, text });
  }

  function reset() {
    setBookings(sampleBookings);
    setView({ kind: "idle" });
  }

  function renderPanel() {
    if (draft) {
      const { length, total, deposit } = priceOf(draft.unit, draft.from, draft.to);
      return (
        <>
          <h3>{draft.unit}</h3>
          <dl>
            <div>
              <dt>Dates</dt>
              <dd>
                {rangeText(draft.from, draft.to)}, {length}{" "}
                {length === 1 ? "day" : "days"}
              </dd>
            </div>
            <div>
              <dt>Total</dt>
              <dd>{rupiah(total)}</dd>
            </div>
            <div>
              <dt>Deposit</dt>
              <dd>{rupiah(deposit)}</dd>
            </div>
          </dl>
          {length === 1 && (
            <p>Need it longer? Click another day in the same row.</p>
          )}
          <div className={styles.actions}>
            <button type="button" className={styles.primary} onClick={create}>
              Book it
            </button>
          </div>
        </>
      );
    }

    if (selected) {
      const { total, deposit } = priceOf(selected.unit, selected.from, selected.to);
      return (
        <>
          <h3>
            <CyberText key={selected.status} text={selected.status} />
          </h3>
          <div className={styles.track} aria-hidden="true">
            {statuses.map((status, index) => (
              <i
                key={status}
                data-done={statuses.indexOf(selected.status) >= index}
              />
            ))}
          </div>
          <dl>
            <div>
              <dt>Renter</dt>
              <dd>{selected.name}</dd>
            </div>
            <div>
              <dt>Unit</dt>
              <dd>
                {selected.unit}, {rangeText(selected.from, selected.to)}
              </dd>
            </div>
            <div>
              <dt>Total</dt>
              <dd>{rupiah(total)}</dd>
            </div>
          </dl>
          <div className={styles.actions}>
            {selected.status === "Awaiting deposit" && (
              <>
                <button
                  type="button"
                  className={styles.primary}
                  onClick={() => setStatus(selected, "Confirmed")}
                >
                  Log deposit {rupiah(deposit)}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    release(
                      selected,
                      "Auto-cancelled",
                      `No deposit in 2 hours. ${selected.unit} is free again.`,
                    )
                  }
                >
                  Skip 2 hours, no deposit
                </button>
              </>
            )}
            {selected.status === "Confirmed" && (
              <button
                type="button"
                className={styles.primary}
                onClick={() => setStatus(selected, "Rented out")}
              >
                Picked up
              </button>
            )}
            {selected.status === "Rented out" && (
              <button
                type="button"
                className={styles.primary}
                onClick={() =>
                  release(
                    selected,
                    "Done",
                    `${selected.unit} is back and ready to rent.`,
                  )
                }
              >
                Returned
              </button>
            )}
          </div>
        </>
      );
    }

    if (view.kind === "notice") {
      return (
        <>
          {view.alarm && <span className="surge" aria-hidden="true" />}
          <h3 data-alarm={view.alarm}>
            <CyberText key={view.text} text={view.title} />
          </h3>
          <p>{view.text}</p>
        </>
      );
    }

    return (
      <>
        <h3>Shop calendar</h3>
        <p>Click an empty slot to book it. Click a name to manage the rental.</p>
        <p>Try Tue, then Sat, on R6-01. Bunga got there first.</p>
      </>
    );
  }

  return (
    <DemoFrame
      title="Satzu Calendar"
      hint="A mini version with the same booking rules. All data here is sample data."
    >
      <div className={styles.rental}>
        <div className={styles.calendar}>
          <div className={styles.head} aria-hidden="true">
            <span />
            <div>
              {days.map((day) => (
                <span key={day}>{day}</span>
              ))}
            </div>
          </div>

          {units.map((unit) => {
            const booked = bookings.filter((item) => item.unit === unit.code);
            return (
              <div
                key={unit.code}
                className={styles.row}
                role="group"
                aria-label={`${unit.name} ${unit.code}`}
              >
                <p>
                  <b>{unit.code}</b>
                  <span>{unit.name}</span>
                </p>
                <div className={styles.slots}>
                  {days.map((day, index) => {
                    const booking = booked.find(
                      (item) => item.from <= index && item.to >= index,
                    );

                    if (booking) {
                      if (booking.from !== index) return null;
                      return (
                        <button
                          key={day}
                          type="button"
                          className={styles.booking}
                          style={{
                            gridColumn: `${booking.from + 1} / ${booking.to + 2}`,
                          }}
                          data-status={booking.status}
                          aria-pressed={selected?.id === booking.id}
                          aria-label={`${booking.name}, ${rangeText(booking.from, booking.to)}, ${booking.status}`}
                          onClick={() => pickBooking(booking)}
                        >
                          {booking.name}
                        </button>
                      );
                    }

                    return (
                      <button
                        key={day}
                        type="button"
                        className={styles.slot}
                        style={{ gridColumn: index + 1 }}
                        aria-label={`${day}, free`}
                        aria-pressed={
                          draft?.unit === unit.code &&
                          draft.from <= index &&
                          draft.to >= index
                        }
                        onClick={() => pickDay(unit.code, index)}
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}

          <div className={styles.legend}>
            {statuses.map((status) => (
              <span key={status}>
                <i data-status={status} aria-hidden="true" />
                {status}
              </span>
            ))}
            <button type="button" onClick={reset}>
              Reset
            </button>
          </div>
        </div>

        <div className={styles.panel} aria-live="polite">
          {renderPanel()}
        </div>
      </div>
    </DemoFrame>
  );
}
