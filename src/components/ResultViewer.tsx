import { useState } from "react";
import { TableView } from "./TableView";
import { JsonView } from "./JsonView";

interface ResultViewerProps {
  data: any;
}

export default function ResultViewer({ data }: ResultViewerProps) {
  const [view, setView] = useState<"table" | "json">("table");

  const isTableData =
    Array.isArray(data) &&
    data.length > 0 &&
    typeof data[0] === "object";

  return (
    <div className="mt-4 border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="flex justify-between items-center px-4 py-2 bg-gray-800 text-white">
        <span className="font-semibold">Result</span>

        {isTableData && (
          <div className="flex gap-2">
            <button
              onClick={() => setView("table")}
              className={`px-3 py-1 rounded ${
                view === "table" ? "bg-green-600" : "bg-gray-600"
              }`}
            >
              Table
            </button>
            <button
              onClick={() => setView("json")}
              className={`px-3 py-1 rounded ${
                view === "json" ? "bg-green-600" : "bg-gray-600"
              }`}
            >
              JSON
            </button>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="bg-black text-white p-3 overflow-auto max-h-[400px]">
        {view === "table" && isTableData ? (
          <TableView data={data} />
        ) : (
          <JsonView data={data} />
        )}
      </div>
    </div>
  );
}
