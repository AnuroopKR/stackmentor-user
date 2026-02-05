interface JsonViewProps {
  data: any;
}

export function JsonView({ data }: JsonViewProps) {
  return (
    <pre className="text-green-300 text-sm">
      {JSON.stringify(data, null, 2)}
    </pre>
  );
}
