import type { GuideTable } from "./guides";

/** The first cell of every row names it, so it is a row header for screen readers. */
export function GuideTableView({ table }: { table: GuideTable }) {
  return (
    <div role="region" aria-label={table.caption} tabIndex={0} className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm tabular-nums">
        <caption className="pb-2 text-left text-muted">{table.caption}</caption>
        <thead>
          <tr className="border-b border-app">
            {table.columns.map((column, index) =>
              column ? <th key={column} scope="col" className="py-2 pr-4 align-bottom font-semibold">{column}</th> : <td key={index} />,
            )}
          </tr>
        </thead>
        <tbody>
          {table.rows.map(([name, ...cells]) => (
            <tr key={name} className="border-b border-app">
              <th scope="row" className="py-2.5 pr-4 align-top font-semibold">{name}</th>
              {cells.map((cell, index) => <td key={index} className="py-2.5 pr-4 align-top last:pr-0">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
