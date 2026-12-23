"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import DemoFrame from "./DemoFrame";
import { routerMenus, routerOutput } from "./router-commands";
import styles from "./router-demo.module.css";

const PROMPT = "[dyhel@CHR-LAB] >";
const HELP = `Perintah yang tersedia:
${Object.keys(routerOutput).join("\n")}
clear`;

type Entry = { id: number; command: string; output: string };

export default function RouterDemo() {
  const [menu, setMenu] = useState(1);
  const [input, setInput] = useState("");
  const [log, setLog] = useState<Entry[]>([
    {
      id: 0,
      command: "/ip address print",
      output: routerOutput["/ip address print"],
    },
  ]);
  const screenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const screen = screenRef.current;
    if (log.length > 1) {
      screen?.scrollTo({ top: screen.scrollHeight, behavior: "smooth" });
    }
  }, [log]);

  function run(raw: string) {
    const command = raw.trim().replace(/\s+/g, " ").toLowerCase();
    if (!command) return;

    if (command === "clear") {
      setLog([]);
      return;
    }

    const key = command.startsWith("/") ? command : `/${command}`;
    const output =
      command === "help" || command === "?"
        ? HELP
        : (routerOutput[key] ??
          `bad command name ${command.split(" ")[0]} (line 1 column 1)\nKetik help untuk melihat daftar perintah.`);

    setLog((entries) => [
      ...entries.slice(-11),
      { id: (entries.at(-1)?.id ?? 0) + 1, command, output },
    ]);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    run(input);
    setInput("");
  }

  return (
    <DemoFrame
      title="MikroTik CHR"
      hint="Pilih menu dan perintah, atau ketik sendiri di terminal. Coba help."
    >
      <div className={styles.router}>
        <div className={styles.menu} role="group" aria-label="Menu router">
          {routerMenus.map((item, index) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={menu === index}
              onClick={() => {
                setMenu(index);
                run(item.commands[0]);
              }}
            >
              {item.name}
            </button>
          ))}
        </div>

        <div className={styles.terminal}>
          <div className={styles.commands}>
            {routerMenus[menu].commands.map((command) => (
              <button key={command} type="button" onClick={() => run(command)}>
                {command}
              </button>
            ))}
          </div>

          <div
            ref={screenRef}
            className={styles.screen}
            role="log"
            aria-label="Keluaran terminal"
            tabIndex={0}
          >
            {log.map((entry) => (
              <div key={entry.id} className={styles.entry}>
                <p>
                  <span>{PROMPT}</span> {entry.command}
                </p>
                <pre>{entry.output}</pre>
              </div>
            ))}
          </div>

          <form className={styles.prompt} onSubmit={submit}>
            <label htmlFor="router-command">{PROMPT}</label>
            <input
              id="router-command"
              value={input}
              maxLength={60}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="ketik perintah"
              onChange={(event) => setInput(event.target.value)}
            />
            <button type="submit">Enter</button>
          </form>
        </div>
      </div>
    </DemoFrame>
  );
}
