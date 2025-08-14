export default function Pagination({ page, totalPages, onPage }) {
  if (totalPages <= 1) return null;
  const prev = () => onPage(Math.max(1, page - 1));
  const next = () => onPage(Math.min(totalPages, page + 1));
  return (
    <div className="flex items-center gap-3 justify-end mt-3">
      <button className="px-3 py-1 border rounded" onClick={prev} disabled={page===1}>Prev</button>
      <span className="text-sm">Page {page} / {totalPages}</span>
      <button className="px-3 py-1 border rounded" onClick={next} disabled={page===totalPages}>Next</button>
    </div>
  );
}
