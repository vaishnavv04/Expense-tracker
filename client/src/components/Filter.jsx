export default function Filter({ category, setCategory, search, setSearch }) {
  const cats = ["", "Food","Transport","Bills","Shopping","Entertainment","Misc"];
  return (
    <div className="flex flex-wrap gap-2 items-center">
      <select className="border p-2 rounded" value={category} onChange={e=>setCategory(e.target.value)}>
        {cats.map(c => <option key={c} value={c}>{c || "All Categories"}</option>)}
      </select>
      <input className="border p-2 rounded" placeholder="Search title..." value={search} onChange={e=>setSearch(e.target.value)} />
    </div>
  );
}
