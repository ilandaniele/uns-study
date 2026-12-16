"use client";

import { memo } from "react";

export interface TableMarkButtonProps {
  tableId: string;
  /** "Mesa 3", always part of the accessible name. */
  name: string;
  /** Community nickname, shown instead of the name when the table has one. */
  nickname: string | null;
  x: number;
  y: number;
  width: number;
  height: number;
  /** Seats of the table that can be marked (nobody is checked in on them). */
  seatCount: number;
  /** Every markable seat of the table is already picked. */
  selected: boolean;
  disabled: boolean;
  onToggle: (tableId: string) => void;
}

const MAX_CHARS = 14;
const PILL_HEIGHT = 52;

/** Admin only: the middle of a table as a button that picks all its seats for a bulk mark. */
export const TableMarkButton = memo(function TableMarkButton({ tableId, name, nickname, x, y, width, height, seatCount, selected, disabled, onToggle }: TableMarkButtonProps) {
  const full = nickname ?? name;
  const text = full.length > MAX_CHARS ? `${full.slice(0, MAX_CHARS - 1)}…` : full;
  const pillWidth = Math.min(width - 8, text.length * 13 + 84);
  const blocked = disabled || seatCount === 0;
  const places = seatCount === 1 ? "1 lugar" : `${seatCount} lugares`;
  const label = seatCount === 0
    ? `${name}: todos los lugares tienen a alguien sentado`
    : `${selected ? "Quitar" : "Elegir"} toda la ${name} (${places})`;
  const ink = selected ? "white" : "var(--text)";
  const toggle = () => { if (!blocked) onToggle(tableId); };

  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      aria-pressed={selected}
      aria-disabled={blocked || undefined}
      data-table-mark={tableId}
      className={`seat-button outline-none ${blocked ? "cursor-not-allowed" : "cursor-pointer"}`}
      onClick={toggle}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggle();
        }
      }}
      transform={`translate(${x + width / 2} ${y + height / 2})`}
    >
      <title>{label}</title>
      <rect x={-width / 2} y={-height / 2} width={width} height={height} rx={10} fill="transparent" />
      <rect x={-pillWidth / 2 - 6} y={-PILL_HEIGHT / 2 - 6} width={pillWidth + 12} height={PILL_HEIGHT + 12} rx={PILL_HEIGHT / 2 + 6} fill="none" stroke="var(--primary)" strokeWidth={4} strokeDasharray="6 4" className="seat-focus-ring" />
      <rect x={-pillWidth / 2} y={-PILL_HEIGHT / 2} width={pillWidth} height={PILL_HEIGHT} rx={PILL_HEIGHT / 2} fill={selected ? "var(--primary)" : "var(--surface)"} stroke="var(--primary)" strokeWidth={3} />
      <g opacity={blocked ? 0.5 : 1}>
        {/* Checkbox: empty or ticked, so the picked state does not depend on colour. */}
        <g transform={`translate(${-pillWidth / 2 + 32} 0)`} fill="none" stroke={ink} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
          <rect x={-11} y={-11} width={22} height={22} rx={6} />
          {selected ? <path d="M-5 0l4 4 7-8" /> : null}
        </g>
        <text x={18} textAnchor="middle" dominantBaseline="central" fontSize={22} fontWeight={600} className="font-display" fill={ink}>{text}</text>
      </g>
    </g>
  );
});
