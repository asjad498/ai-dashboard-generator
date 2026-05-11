import ReactMarkdown from "react-markdown";

import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";

import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

import { Copy, Check } from "lucide-react";

import { useState } from "react";

export default function ResponsePanel({ response }) {
  const [copied, setCopied] = useState(false);

  const copyFullResponse = async () => {
    await navigator.clipboard.writeText(response);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <div className="bg-[#0f172a] text-white rounded-xl shadow p-5 h-[500px] overflow-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">AI Response</h2>

        <button
          onClick={copyFullResponse}
          className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-3 py-1 rounded-lg text-sm"
        >
          {copied ? (
            <>
              <Check size={16} />
              Copied
            </>
          ) : (
            <>
              <Copy size={16} />
              Copy All
            </>
          )}
        </button>
      </div>
      <ReactMarkdown
        components={{
          code({ inline, className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || "");

            const codeText = String(children).replace(/\n$/, "");

            const copyCode = async () => {
              await navigator.clipboard.writeText(codeText);
            };

            return !inline && match ? (
              <div className="relative">
                <button
                  onClick={copyCode}
                  className="absolute top-2 right-2 z-10 bg-gray-800 hover:bg-gray-700 text-white text-xs px-2 py-1 rounded"
                >
                  Copy
                </button>

                <SyntaxHighlighter
                  style={oneDark}
                  language={match[1]}
                  PreTag="div"
                  {...props}
                >
                  {codeText}
                </SyntaxHighlighter>
              </div>
            ) : (
              <code className="bg-gray-800 px-1 py-0.5 rounded" {...props}>
                {children}
              </code>
            );
          },
        }}
      >
        {response || "AI response will appear here..."}
      </ReactMarkdown>
    </div>
  );
}
