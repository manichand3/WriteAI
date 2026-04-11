import React, { useState } from "react";
import { GoogleGenAI } from "@google/genai";
import { db } from "../services/firebase.js";
import { collection, addDoc } from "firebase/firestore";

const Editor = () => {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  console.log(prompt);
  const ai = new GoogleGenAI({
    apiKey: import.meta.env.VITE_GEMINI_API_KEY,
  });
  const generateText = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });
      const aiText = response.text;
      setResult(aiText);
      await addDoc(collection(db, "history"), {
        prompt: prompt,
        result: aiText,
        createdAt: new Date(),
      });
    } catch (err) {
      console.error(err);
      setResult("Something went wrong");
    } finally {
      setLoading(false);
      setPrompt(" ");
    }
  };

  return (
    <div>
      <h1>Write AI Editor</h1>
      <textarea
        placeholder="write your prompt"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      ></textarea>
      <br />
      <button onClick={generateText}>
        {" "}
        {loading ? "Generating..." : "Generate"}
      </button>
      <h3>result</h3>
      <p>{result}</p>
    </div>
  );
};

export default Editor;
