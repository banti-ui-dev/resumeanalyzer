"use client";

import { useStore } from "@/store/useStore";
import Message from "./Message";

export default function ChatBox() {
  const { messages } = useStore();

  return (
    <div className="h-[400px] overflow-y-auto border p-4 rounded flex flex-col gap-3">
      {messages.map((msg, i) => (
        <Message key={i} message={msg} />
      ))}
    </div>
  );
}