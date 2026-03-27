import { create } from "zustand";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface Store {
  resumeText: string;
  messages: Message[];
  suggestions: string[];
  flags: string[];

  setResume: (text: string) => void;
  addMessage: (msg: Message) => void;
  setSuggestions: (q: string[]) => void;
  addFlag: (item: string) => void;
}

export const useStore = create<Store>((set) => ({
  resumeText: "",
  messages: [],
  suggestions: [],
  flags: [],

  setResume: (text) => set({ resumeText: text }),
  addMessage: (msg) =>
    set((state) => ({ messages: [...state.messages, msg] })),
  setSuggestions: (q) => set({ suggestions: q }),
  addFlag: (item) =>
    set((state) => ({ flags: [...state.flags, item] })),
}));