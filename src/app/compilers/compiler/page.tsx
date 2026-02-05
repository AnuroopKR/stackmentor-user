"use client";

import CodeEditor from "@/components/CodeEditor";
import ResultViewer from "@/components/ResultViewer";
import { useState } from "react";

export default function JavaScriptCompiler() {
  const [code, setCode] = useState(
`console.log("Hello World");

const a = 10;
const b = 20;
a + b;

abc;`
  );


  function runCodeInBrowser(
  code: string,
  onMessage: (msg: any) => void
) {
  const workerCode = `
    console.log = (...args) => {
      postMessage({ type: "log", value: args.join(" ") });
    };

    self.onerror = (e) => {
      postMessage({ type: "error", value: e.message });
    };

    try {
      eval(${JSON.stringify(code)});
    } catch (err) {
      postMessage({ type: "error", value: err.toString() });
    }
  `;

  const blob = new Blob([workerCode], {
    type: "application/javascript",
  });

  const worker = new Worker(URL.createObjectURL(blob));

  worker.onmessage = (e) => {
    onMessage(e.data); // 🔥 stream output
  };

  // Kill worker after max time
  setTimeout(() => worker.terminate(), 12000);

  return worker;
}



const [output, setOutput] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleRun = () => {
  setError(null);
  setOutput([]); // reset output
  setLoading(true);

  const worker = runCodeInBrowser(code, (msg) => {
    setOutput((prev) => [...prev, msg]); // 🔥 live append
  });

  // stop loading after max runtime
  setTimeout(() => {
    worker.terminate();
    setLoading(false);
  }, 12000);
};



  return (
    <div className="mx-auto p-6 space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          JavaScript Online Compiler
        </h1>

        <button
          onClick={handleRun}
          disabled={loading}
          className="px-5 py-2 bg-green-600 text-white rounded disabled:opacity-50"
        >
          {loading ? "Running..." : "▶ Run"}
        </button>
      </div>

      {/* Layout */}
      <div className="flex gap-4 h-[502px]">
        {/* Editor */}
        <div className="w-2/3 border rounded">
          <CodeEditor value={code} onChange={setCode} />
        </div>

        {/* Output */}
        <div className="w-1/3 border rounded p-3 overflow-auto">
          <div className="space-y-2 font-mono text-sm">
      {output.map((item, i) => (
        <div
          key={i}
          className={item.type === "error" ? "text-red-500" : ""}
        >
          {item.type === "log" && item.value}
          {item.type === "error" && item.value}
          {item.type === "result" && JSON.stringify(item.value)}
        </div>
      ))}
    </div>
        </div>
      </div>
    </div>
  );
}
