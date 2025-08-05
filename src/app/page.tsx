"use client";
import { useState } from "react";
import MoodInput from "@/components/MoodInput";
import MoodOutput from "@/components/MoodOutput";

export default function Home() {
  const [mood, setMood] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [generated, setGenerated] = useState(false);
  const handleGenerate = () => { 
    const lowerMood = mood.toLowerCase();
    if (lowerMood === "happy") {
      setSubject("Feeling Great!");
      setBody("I'm feeling really happy today! Hope you are too!");
    } else if (lowerMood === "sad") {
      setSubject("A Bit Down");
      setBody("I'm feeling a bit sad today. Just wanted to share.");
    } else if (lowerMood === "angry") {
      setSubject("Frustrated");
      setBody("I'm quite angry today. Things aren't going well.");
    } else {
      setSubject("Mood Update");
      setBody(`I'm feeling ${mood} today.`);
    }
    setGenerated(true);
  }
  const hanleReset = () => {
    setMood("");
    setSubject("");
    setBody("");
    setGenerated(false);
  }
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="max-w-xl mx-auto p-6 mt-20 rounded-lg shadow-sm bg-amber-50 space-y-6">
        <h1 className="text-2xl font-bold text-gray-700 ">Mood Mail Generator</h1>
        <MoodInput mood={mood} setMood={setMood} onGenerate={handleGenerate}
          disabled={generated}
        />
        <MoodOutput subject={subject} body={body}  onReset={hanleReset}/>
       </div>
    </div>
  );
}
