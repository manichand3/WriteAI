import React, { useState } from "react";
import { GoogleGenAI } from "@google/genai";

const Editor = () => {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  console.log(prompt);
  const ai = new GoogleGenAI({
    apiKey: "AIzaSyD-kQRcK4BWJdR5A1QYC8dxdJJx9SI_BXg",
  });
  const generateText = async () => {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      setResult(response.text);
    } catch (err) {
      console.error(err);
      setResult("Something went wrong");
    }
    setPrompt("");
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
      <button onClick={generateText}>Generate</button>
      <h3>result</h3>
      <p>{result}</p>
    </div>
  );
};

export default Editor;
