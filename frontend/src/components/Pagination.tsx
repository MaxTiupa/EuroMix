import React from 'react';

interface Props {
  page: number;
  pages: number;
  onChange: (page: number) => void;
}

/** Page buttons with ellipsis: 1 … 4 5 [6] 7 8 … 20 */
export default function Pagination({ page, pages, onChange }: Props) {
  if (pages <= 1) return null;
  const nums: (number | '…')[] = [];
  for (let i = 1; i <= pages; i++) {
    if (i === 1 || i === pages || Math.abs(i - page) <= 2) nums.push(i);
    else if (nums[nums.length - 1] !== '…') nums.push('…');
  }
  return (
    <div className="pagination">
      <button disabled={page <= 1} onClick={() => onChange(page - 1)}>
        ‹
      </button>
      {nums.map((n, i) =>
        n === '…' ? (
          <span key={i}>…</span>
        ) : (
          <button key={i} className={n === page ? 'is-active' : ''} onClick={() => onChange(n)}>
            {n}
          </button>
        ),
      )}
      <button disabled={page >= pages} onClick={() => onChange(page + 1)}>
        ›
      </button>
    </div>
  );
}
