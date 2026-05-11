export default function PromptBox({
  prompt,
  setPrompt,
  model,
  setModel,
  onGenerate,
  loading,
}) {
  return (
    <div className="bg-white rounded-xl shadow p-5">
      <h3 className="text-lg font-semibold mb-4">Generate Dashboard</h3>

      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Describe the dashboard you want..."
        className="w-full border rounded-lg p-3 h-40 outline-none focus:ring-2 focus:ring-blue-500"
      />

      <div className="flex justify-between items-center mt-4">
        <select
          value={model}
          onChange={(e) => setModel(e.target.value)}
          className="border rounded-lg px-3 py-2"
        >
          <option value="qwen2.5:7b">qwen2.5:7b</option>

          <option value="deepseek-coder:6.7b">deepseek-coder:6.7b</option>

          <option value="phi3">phi3</option>
        </select>

        <button
          onClick={onGenerate}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
        >
          {loading ? "Generating..." : "Generate"}
        </button>
      </div>
    </div>
  );
}
