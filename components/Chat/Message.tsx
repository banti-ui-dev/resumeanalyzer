"use client";

import { useStore } from "@/store/useStore";

export default function Message({ message }: any) {
  const addFlag = useStore((s) => s.addFlag);

  const isUser = message.role === "user";

  return (
    <div
      className={`p-3 rounded max-w-[80%] ${
        isUser
          ? "bg-blue-500 text-white self-end"
          : "bg-gray-200 self-start"
      }`}
    >
      <p>{message.content}</p>

      {!isUser && (
        <button
          onClick={() => addFlag(message.content)}
          className="text-xs mt-2 underline"
        >
          Flag this
        </button>
      )}
    </div>
  );
}