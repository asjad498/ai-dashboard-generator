export default function Header() {
  return (
    <div className="bg-white shadow px-6 py-4 flex justify-between items-center">
      <h2 className="text-xl font-semibold">AI Dashboard Generator</h2>

      <div className="text-sm text-gray-500">Local LLM via Ollama</div>
    </div>
  );
}
