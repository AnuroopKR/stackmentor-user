"use client";

import CodeEditor from "@/components/CodeEditor";
import ResultViewer from "@/components/ResultViewer";
import { useEffect, useState } from "react";

const ALLOWED_ACTIONS = ["find", "aggregate", "count"];

export default function MongoPlayground() {
  const [code, setCode] = useState(`{
  "collection": "users",
  "action": "find",
  "query": {}
}`);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);

  const handleRun = () => {
    setError(null);
    setResult(null);

    let parsed: any;

    try {
      parsed = JSON.parse(code);
    } catch {
      setError("Invalid JSON format");
      return;
    }

    if (!parsed.collection || typeof parsed.collection !== "string") {
      setError("`collection` is required and must be a string");
      return;
    }

    if (!parsed.action || !ALLOWED_ACTIONS.includes(parsed.action)) {
      setError("Invalid `action`. Allowed: find, aggregate, count");
      return;
    }

    if (JSON.stringify(parsed).includes("$where")) {
      setError("Unsafe operator `$where` is not allowed");
      return;
    }

    setResult({
      data: [
        { _id: "1", name: "Anu", age: 25 },
        { _id: "2", name: "Rahul", age: 28 },
      ],
      explain: {
        executionTimeMs: 2,
        totalDocsReturned: 2,
        totalDocsExamined: 2,
        indexUsed: "age_1",
      },
    });
  };
  useEffect(()=>{
    console.log(code)
  })

  return (
    <div className="mx-auto p-6 space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">MongoDB Online Compiler</h1>

        <button
          onClick={handleRun}
          className="px-5 py-2 bg-green-600 text-white rounded"
        >
          ▶ Run Query
        </button>
      </div>

      {/* Main Layout */}
      <div className="flex gap-4 h-[502px]">
        {/* Editor */}
        <div className="w-2/3 border rounded">
          <CodeEditor value={code} onChange={setCode} />
        </div>

        {/* Result Panel */}
        <div className="w-1/3 border rounded p-3 overflow-auto">
          {error && (
            <div className="bg-red-900/40 text-red-300 p-3 rounded mb-3">
              ❌ {error}
            </div>
          )}

          {result && <ResultViewer data={result.data} />}

          {!error && !result && (
            <div className="text-gray-400 text-sm">
              Run a query to see results
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
