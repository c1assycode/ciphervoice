"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Message = {
  role: "assistant" | "user";
  content: string;
};

export default function AIChatbot() {

  const [open, setOpen] = useState(false);

  const [input, setInput] = useState<string>("");

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hello — I’m the CipherVoice AI assistant. I can help explain reports, workflows, tracking systems, evidence uploads, and privacy practices.",
    },
  ]);

  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {

    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });

  }, [messages]);

  async function sendMessage() {

    if (!input.trim()) return;

    const userMessage = {
      role: "user",
      content: input,
    };

    setMessages((prev: any) => [
      ...prev,
      userMessage,
    ]);

    setInput("");

    setLoading(true);

    try {

      const response = await fetch("/api/chat", {

        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          message: input,
        }),
      });

      const data = await response.json();

      setMessages((prev: any) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply,
        },
      ]);

    } catch {

      setMessages((prev: any) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Something went wrong while connecting to CipherVoice AI.",
        },
      ]);
    }

    setLoading(false);
  }

  return (

    <>

      {/* FLOATING BUTTON */}
      <motion.button

        onClick={() => setOpen(!open)}

        whileHover={{
          scale: 1.1,
          rotate: 4,
        }}

        whileTap={{
          scale: 0.95,
        }}

        transition={{
          type: "spring",
          stiffness: 300,
          damping: 12,
        }}

        className="fixed bottom-6 right-6 z-50"
      >

        {/* GLOW */}
        <div className="pointer-events-none absolute inset-0 rounded-full bg-cyan-400/30 blur-2xl"></div>

        {/* FLOATING ROBOT */}
        <motion.div

          animate={{
            y: [0, -6, 0],
          }}

          transition={{
            repeat: Infinity,
            duration: 3,
            ease: "easeInOut",
          }}

          className="relative flex h-20 w-20 items-center justify-center"
        >

          {/* OUTER BODY */}
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 shadow-[0_12px_40px_rgba(59,130,246,0.45)]">

            {/* FRIENDLY FACE */}
            <motion.div

            animate={{
                y: [0, -2, 0],
            }}

            transition={{
                repeat: Infinity,
                duration: 2.5,
                ease: "easeInOut",
            }}

            className="relative flex h-14 w-14 flex-col items-center justify-center rounded-full bg-slate-950 shadow-inner"
            >

            {/* EYES */}
            <div className="flex gap-3">

                <motion.div
                animate={{
                    scaleY: [1, 1, 0.15, 1],
                }}
                transition={{
                    repeat: Infinity,
                    duration: 4,
                    times: [0, 0.85, 0.9, 1],
                }}
                className="h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,0.8)]"
                />

                <motion.div
                animate={{
                    scaleY: [1, 1, 0.15, 1],
                }}
                transition={{
                    repeat: Infinity,
                    duration: 4,
                    times: [0, 0.85, 0.9, 1],
                }}
                className="h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,0.8)]"
                />

            </div>

            {/* HAPPY MOUTH */}
            <div className="mt-2 flex items-center justify-center">

                <div className="h-2 w-5 rounded-b-full border-b-2 border-cyan-300"></div>

            </div>

            </motion.div>

            {/* SPARK */}
            <motion.div

              animate={{
                y: [0, -4, 0],
                opacity: [0.5, 1, 0.5],
              }}

              transition={{
                repeat: Infinity,
                duration: 2,
              }}

              className="absolute -right-1 top-1 text-sm text-white"
            >
              ✦
            </motion.div>

          </div>
        </motion.div>
      </motion.button>

      {/* CHAT WINDOW */}
      <AnimatePresence>

        {open && (

          <motion.div

            initial={{
              opacity: 0,
              scale: 0.7,
              y: 40,
            }}

            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}

            exit={{
              opacity: 0,
              scale: 0.7,
              y: 20,
            }}

            transition={{
              type: "spring",
              stiffness: 260,
              damping: 20,
            }}

            className="fixed bottom-28 right-6 z-50 w-[380px] overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-2xl"
          >

            {/* HEADER */}
            <div className="border-b border-slate-200 bg-slate-900 px-6 py-5 text-white">

              <p className="text-sm font-medium uppercase tracking-wide text-slate-300">
                CipherVoice AI
              </p>

              <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                Governance Assistant
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Ask questions about reports, workflows, tracking, privacy,
                and organizational review systems.
              </p>
            </div>

            {/* CHAT AREA */}
            <div className="h-[420px] overflow-y-auto px-5 py-5">

              <div className="space-y-4">

                {messages.map((message: any, index) => (

                  <div
                    key={index}
                    className={
                      message.role === "assistant"
                        ? "max-w-[85%] rounded-3xl rounded-bl-md px-5 py-4 text-sm leading-relaxed bg-slate-100 text-slate-700"
                        : "max-w-[85%] rounded-3xl ml-auto rounded-br-md px-5 py-4 text-sm leading-relaxed bg-slate-900 text-white"
                    }
                    >
                    <div className="whitespace-pre-wrap">
                      {message.content}
                    </div>

                    {/* SMART NAVIGATION LINKS */}
                    {message.role === "assistant" && (

                    <div className="mt-4 flex flex-wrap gap-2">

                        {message.content.toLowerCase().includes("privacy") && (

                        <a
                            href="/privacy"
                            className="rounded-full bg-slate-900 px-4 py-2 text-xs font-medium text-white transition hover:bg-slate-800"
                        >
                            Open Privacy Page
                        </a>

                        )}

                        {message.content.toLowerCase().includes("track") && (

                        <a
                            href="/track"
                            className="rounded-full bg-slate-900 px-4 py-2 text-xs font-medium text-white transition hover:bg-slate-800"
                        >
                            Open Tracking Portal
                        </a>

                        )}

                        {message.content.toLowerCase().includes("report") && (

                        <a
                            href="/report"
                            className="rounded-full bg-slate-900 px-4 py-2 text-xs font-medium text-white transition hover:bg-slate-800"
                        >
                            Open Report Page
                        </a>

                        )}

                    </div>

                    )}

                  </div>

                ))}

                {loading && (

                  <div className="max-w-[85%] rounded-3xl rounded-bl-md bg-slate-100 px-5 py-4 text-sm text-slate-500">
                    CipherVoice AI is thinking...
                  </div>

                )}

                <div ref={messagesEndRef}></div>

              </div>
            </div>

            {/* INPUT */}
            <div className="border-t border-slate-200 p-4">

              <div className="flex gap-3">

                <input
                  type="text"
                  placeholder="Ask CipherVoice AI..."
                  className="flex-1 rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-500"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                />

                <button
                  className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
                  onClick={sendMessage}
                  disabled={loading}
                >
                  Send
                </button>

              </div>
            </div>
          </motion.div>

        )}

      </AnimatePresence>

    </>
  );
}

