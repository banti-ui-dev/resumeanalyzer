"use client";

import { useStore } from "@/store/useStore";

export default function FlagPanel() {
  const { flags } = useStore();

  return (
    <div className="border p-4 rounded h-[400px] overflow-y-auto">
      <h3 className="font-bold mb-2">Flagged Insights</h3>

      {flags.length === 0 && (
        <p className="text-sm text-gray-500">No flags yet</p>
      )}

      {flags.map((item, i) => (
        <div key={i} className="border-b py-2 text-sm">
          {item}
        </div>
      ))}
    </div>
  );
}