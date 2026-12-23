"use client";

import { useEffect, useRef, useState } from "react";
import type {
  FormEvent,
  KeyboardEvent,
} from "react";
import styles from "./ai-chat.module.css";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const WELCOME: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "Halo, saya Dyhel AI berbasis Gemini. Tanyakan tentang project, skill jaringan, MikroTik, FTTH, GPON, atau pengalaman NOC di portofolio ini.",
};

const QUICK_PROMPTS = [
  "Apa skill utama Dyhel?",
  "Jelaskan project FTTH",
  "Apa tugas NOC Support?",
];

const STORAGE_KEY = "dyhel-gemini-chat-v2";
const MAX_LOCAL_MESSAGES = 20;

function makeMessage(
  role: Message["role"],
  content: string,
): Message {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    role,
    content,
  };
}

function readHistory(): Message[] | null {
  try {
    const saved = JSON.parse(
      window.localStorage.getItem(STORAGE_KEY) ?? "null",
    ) as Message[] | null;

    return Array.isArray(saved) && saved.length > 0
      ? saved.slice(-MAX_LOCAL_MESSAGES)
      : null;
  } catch {
    return null;
  }
}

export default function AiChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [historyLoaded, setHistoryLoaded] = useState(false);

  const listRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!historyLoaded) return;

    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(messages.slice(-MAX_LOCAL_MESSAGES)),
      );
    } catch {
      // Penyimpanan penuh atau diblokir: chat tetap jalan tanpa riwayat.
    }
  }, [messages, historyLoaded]);

  useEffect(() => {
    if (!open) return;

    listRef.current?.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [open, loading, messages]);

  useEffect(() => {
    if (open && !loading) textareaRef.current?.focus({ preventScroll: true });
  }, [open, loading]);

  function openChat() {
    if (!historyLoaded) {
      const saved = readHistory();
      if (saved) setMessages(saved);
      setHistoryLoaded(true);
    }
    setOpen(true);
  }

  function closeChat() {
    setOpen(false);
    launcherRef.current?.focus({ preventScroll: true });
  }

  async function send(text: string) {
    const clean = text.trim();

    if (!clean || loading) return;

    const userMessage = makeMessage("user", clean);
    const next = [...messages, userMessage].slice(
      -MAX_LOCAL_MESSAGES,
    );

    setMessages(next);
    setInput("");
    setLoading(true);

    const answer = makeMessage("assistant", "");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: next.map(({ role, content }) => ({
            role,
            content,
          })),
        }),
      });

      if (!response.ok || !response.body) {
        const data = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(data?.error ?? "Chatbot gagal menjawab.");
      }

      // Jawaban ditampilkan sambil diterima, tidak menunggu selesai.
      const reader = response.body
        .pipeThrough(new TextDecoderStream())
        .getReader();

      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        if (!value) continue;

        answer.content += value;
        const partial = { ...answer };
        setMessages((current) =>
          current.at(-1)?.id === partial.id
            ? [...current.slice(0, -1), partial]
            : [...current, partial],
        );
      }

      if (!answer.content) throw new Error("Gemini tidak mengembalikan jawaban.");
    } catch (error) {
      setMessages((current) => [
        ...current,
        makeMessage(
          "assistant",
          `Koneksi bermasalah: ${
            error instanceof Error
              ? error.message
              : "Silakan coba lagi."
          }`,
        ),
      ]);
    } finally {
      setLoading(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void send(input);
  }

  function keyDown(
    event: KeyboardEvent<HTMLTextAreaElement>,
  ) {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      void send(input);
    }
  }

  function reset() {
    setMessages([WELCOME]);
    setInput("");
  }

  return (
    <aside
      className={`${styles.chat} ${open ? styles.open : ""}`}
      aria-label="Dyhel AI chatbot berbasis Gemini"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") closeChat();
      }}
    >
      <button
        ref={launcherRef}
        type="button"
        className={styles.launcher}
        aria-label={open ? "Tutup chat Dyhel AI" : "Buka chat Dyhel AI"}
        aria-expanded={open}
        aria-controls="dyhel-ai-panel"
        onClick={open ? closeChat : openChat}
      >
        <span className={styles.signal} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>

        <span className={styles.launcherText}>
          <b>DYHEL AI</b>
          <small>
            {open ? "CLOSE CHAT" : "POWERED BY GEMINI"}
          </small>
        </span>

        <span
          className={styles.launcherIcon}
          aria-hidden="true"
        >
          {open ? "×" : "↗"}
        </span>
      </button>

      <section
        id="dyhel-ai-panel"
        className={styles.panel}
        inert={!open}
      >
        <header className={styles.header}>
          <div className={styles.identity}>
            <span className={styles.online} />

            <div>
              <h2>Dyhel AI</h2>
              <p>GEMINI PORTFOLIO ASSISTANT / ONLINE</p>
            </div>
          </div>

          <div className={styles.actions}>
            <button type="button" onClick={reset}>
              RESET
            </button>

            <button
              type="button"
              onClick={closeChat}
              aria-label="Tutup chatbot"
            >
              ×
            </button>
          </div>
        </header>

        <div
          ref={listRef}
          className={styles.messages}
          aria-live="polite"
          aria-busy={loading}
        >
          {messages.map((message) => (
            <article
              key={message.id}
              className={`${styles.message} ${
                message.role === "user"
                  ? styles.user
                  : styles.assistant
              }`}
            >
              <span>
                {message.role === "user"
                  ? "YOU"
                  : "DYHEL_AI"}
              </span>
              <p>{message.content}</p>
            </article>
          ))}

          {loading && messages.at(-1)?.role === "user" && (
            <article
              className={`${styles.message} ${styles.assistant}`}
            >
              <span>DYHEL_AI</span>
              <div
                className={styles.typing}
                aria-label="Gemini sedang mengetik"
              >
                <i />
                <i />
                <i />
              </div>
            </article>
          )}
        </div>

        {messages.length === 1 && (
          <div className={styles.prompts}>
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => void send(prompt)}
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        <form className={styles.composer} onSubmit={submit}>
          <textarea
            ref={textareaRef}
            value={input}
            maxLength={800}
            rows={1}
            placeholder="Tulis pertanyaan..."
            aria-label="Pesan untuk Dyhel AI"
            disabled={loading}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={keyDown}
          />

          <button
            type="submit"
            disabled={loading || !input.trim()}
          >
            SEND ↗
          </button>
        </form>

        <footer className={styles.footer}>
          <span>GEMINI CAN MAKE MISTAKES</span>
          <span>{input.length}/800</span>
        </footer>
      </section>
    </aside>
  );
}
