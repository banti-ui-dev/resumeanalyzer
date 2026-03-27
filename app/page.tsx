import ResumeUpload from "@/components/Resume/ResumeUpload";
import ChatBox from "@/components/Chat/ChatBox";
import ChatInput from "@/components/Chat/ChatInput";
import SuggestionChips from "@/components/Suggestions/SuggestionChips";
import FlagPanel from "@/components/Flags/FlagPanel";

export default function Home() {
  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Left */}
      <div className="md:col-span-2 flex flex-col gap-4">
        <ResumeUpload />
        <SuggestionChips />
        <ChatBox />
        <ChatInput />
      </div>

      {/* Right */}
      <FlagPanel />
    </div>
  );
}