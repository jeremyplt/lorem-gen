"use client";

import { useState } from "react";

const WORDS = "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum".split(" ");

type Mode = "paragraphs" | "sentences" | "words" | "lists";

function randomWord(): string { return WORDS[Math.floor(Math.random() * WORDS.length)]; }

function capitalize(s: string): string { return s.charAt(0).toUpperCase() + s.slice(1); }

function generateSentence(minWords = 5, maxWords = 15): string {
  const len = minWords + Math.floor(Math.random() * (maxWords - minWords));
  const words = Array.from({ length: len }, randomWord);
  words[0] = capitalize(words[0]);
  return words.join(" ") + ".";
}

function generateParagraph(sentences = 4): string {
  return Array.from({ length: sentences }, () => generateSentence()).join(" ");
}

function generateList(items = 5): string {
  return Array.from({ length: items }, () => "• " + capitalize(generateSentence(3, 8).slice(0, -1))).join("\n");
}

export default function Home() {
  const [mode, setMode] = useState<Mode>("paragraphs");
  const [count, setCount] = useState(3);
  const [startWithLorem, setStartWithLorem] = useState(true);
  const [copied, setCopied] = useState(false);

  let output = "";
  if (mode === "paragraphs") {
    const paras = Array.from({ length: count }, () => generateParagraph());
    if (startWithLorem) paras[0] = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. " + paras[0];
    output = paras.join("\n\n");
  } else if (mode === "sentences") {
    const sents = Array.from({ length: count }, () => generateSentence());
    if (startWithLorem) sents[0] = "Lorem ipsum dolor sit amet.";
    output = sents.join(" ");
  } else if (mode === "words") {
    const words = Array.from({ length: count }, randomWord);
    if (startWithLorem) { words[0] = "lorem"; words[1] = "ipsum"; }
    output = words.join(" ");
  } else {
    output = generateList(count);
  }

  const wordCount = output.split(/\s+/).length;
  const charCount = output.length;

  const copy = () => { navigator.clipboard.writeText(output); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  const [key, setKey] = useState(0);
  const regenerate = () => setKey((k) => k + 1);

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-2xl w-full space-y-6" key={key}>
        <div className="text-center">
          <h1 className="text-3xl font-bold">Lorem Ipsum Generator</h1>
          <p className="text-gray-500">Generate placeholder text for your designs</p>
        </div>

        {/* Controls */}
        <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800 space-y-4">
          <div className="flex gap-1">
            {(["paragraphs", "sentences", "words", "lists"] as const).map((m) => (
              <button key={m} onClick={() => setMode(m)}
                className={`px-4 py-2 rounded-lg text-sm capitalize ${mode === m ? "bg-blue-600 text-white" : "bg-gray-100 dark:bg-gray-800"}`}>
                {m}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm">Count: {count}</span>
            <input type="range" min={1} max={mode === "words" ? 100 : 10} value={count} onChange={(e) => setCount(parseInt(e.target.value))} className="flex-1" />
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={startWithLorem} onChange={(e) => setStartWithLorem(e.target.checked)} />
              Start with "Lorem ipsum"
            </label>
          </div>
          <div className="flex gap-2">
            <button onClick={regenerate} className="flex-1 py-2.5 bg-blue-600 text-white rounded-xl font-semibold">🔄 Regenerate</button>
            <button onClick={copy} className={`px-6 py-2.5 rounded-xl font-semibold ${copied ? "bg-green-600 text-white" : "bg-gray-100 dark:bg-gray-800"}`}>
              {copied ? "✓ Copied" : "📋 Copy"}
            </button>
          </div>
        </div>

        {/* Output */}
        <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800">
          <p className="whitespace-pre-wrap text-sm leading-relaxed">{output}</p>
        </div>

        <div className="flex gap-4 text-xs text-gray-400 justify-center">
          <span>{wordCount} words</span>
          <span>{charCount} characters</span>
        </div>
      </div>
    </main>
  );
}
