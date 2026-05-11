import { useState } from "react";

import PromptBox from "../components/dashboard/PromptBox";
import ResponsePanel from "../components/dashboard/ResponsePanel";

import { generateAIResponse } from "../services/aiService";

export default function Dashboard() {
  const [prompt, setPrompt] = useState("");
  const [model, setModel] = useState("qwen2.5:7b");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    try {
      setLoading(true);
      setResponse("");

      await generateAIResponse(
        prompt,
        model,

        (chunk) => {
          setResponse((prev) => prev + chunk);
        },
      );
    } catch (error) {
      console.error(error);

      setResponse("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-2 gap-6">
      <PromptBox
        prompt={prompt}
        setPrompt={setPrompt}
        model={model}
        setModel={setModel}
        onGenerate={handleGenerate}
        loading={loading}
      />

      <ResponsePanel response={response} />
    </div>
  );
}
