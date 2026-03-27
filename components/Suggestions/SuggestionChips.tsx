"use client";

import axios from "axios";
import { useStore } from "@/store/useStore";

export default function SuggestionChips() {
  const { suggestions, messages, addMessage, resumeText } = useStore();

  const handleClick = async (q: string) => {
    addMessage({ role: "user", content: q });

    const res = await axios.post("/api/chat", {
      messages: [...messages, { role: "user", content: q }],
      resume: resumeText,
    });

    addMessage({ role: "assistant", content: res.data.answer });
  };

  return (
    <div className="flex gap-2 flex-wrap mb-3">
      {suggestions.map((q, i) => (
        <button
          key={i}
          className="border px-3 py-1 rounded hover:bg-gray-100"
          onClick={() => handleClick(q)}
        >
          {q}
        </button>
      ))}
    </div>
  );
}