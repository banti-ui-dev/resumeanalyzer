"use client";

import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import axios from "axios";
import { useStore } from "@/store/useStore";

export default function ResumeUpload() {
  const setResume = useStore((s) => s.setResume);
  const setSuggestions = useStore((s) => s.setSuggestions);

  const onDrop = useCallback(async (files: File[]) => {
    const file = files[0];

    const formData = new FormData();
    formData.append("file", file);

    const res = await axios.post("/api/parse", formData);
    setResume(res.data.text);

    // get suggestions
    const sug = await axios.post("/api/suggest", {
      text: res.data.text,
    });

    setSuggestions(sug.data.questions);
  }, []);

  const { getRootProps, getInputProps } = useDropzone({
    accept: { "application/pdf": [] },
    onDrop,
  });

  return (
    <div {...getRootProps()} className="border p-6 cursor-pointer">
      <input {...getInputProps()} />
      <p>Upload Resume (PDF)</p>
    </div>
  );
}