"use client";

import { useState } from "react";
import axios from "axios";
import { useStore } from "@/store/useStore";

export default function ChatInput() {
  const [input, setInput] = useState("");

  const { messages, addMessage, resumeText } = useStore();

  const sendMessage = async (text: string) => {
    addMessage({ role: "user", content: text });

    const res = await axios.post("/api/chat", {
      messages: [...messages, { role: "user", content: text }],
      resume: resumeText,
    });

    addMessage({ role: "assistant", content: res.data.answer });
  };

  return (
    <div className="flex gap-2">
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="border p-2 w-full"
      />
      <button
        onClick={() => {
          sendMessage(input);
          setInput("");
        }}
        className="bg-blue-500 text-white px-4"
      >
        Send
      </button>
    </div>
  );
}