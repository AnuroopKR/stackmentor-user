interface TableViewProps {
  data: Record<string, any>[];
}

export function TableView({ data }: TableViewProps) {
  const columns = Object.keys(data[0]);

  return (
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-gray-900">
          {columns.map((col) => (
            <th
              key={col}
              className="border border-gray-700 px-2 py-1 text-left"
            >
              {col}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, idx) => (
          <tr key={idx} className="odd:bg-gray-800">
            {columns.map((col) => (
              <td
                key={col}
                className="border border-gray-700 px-2 py-1"
              >
                {typeof row[col] === "object"
                  ? JSON.stringify(row[col])
                  : String(row[col])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
