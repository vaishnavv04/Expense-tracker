import { useEffect, useState } from "react";
import api from "../services/api";
import Pagination from "./Pagination";
import Filter from "./Filter";

export default function ExpenseList() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("createdAt:desc");

  const load = async () => {
    const params = { page, limit, sort };
    if (category) params.category = category;
    if (search) params.search = search;
    const { data } = await api.get("/expenses", { params });
    setItems(data.items);
    setTotalPages(data.totalPages);
  };

  useEffect(() => { load(); /* eslint-disable-next-line */ }, [page, category, search, sort]);
  useEffect(() => {
    const refresh = () => load();
    window.addEventListener("expenses:refresh", refresh);
    return () => window.removeEventListener("expenses:refresh", refresh);
  }, []);

  const edit = (x) => {
    window.dispatchEvent(new CustomEvent("expenses:edit", { detail: { edit: x } }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const remove = async (id) => {
    if (!confirm("Delete?")) return;
    await api.delete(`/expenses/${id}`);
    load();
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-semibold">Expenses</h2>
        <div className="flex items-center gap-2">
          <Filter category={category} setCategory={setCategory} search={search} setSearch={setSearch} />
          <select className="border p-2 rounded" value={sort} onChange={e=>setSort(e.target.value)}>
            <option value="createdAt:desc">Newest</option>
            <option value="createdAt:asc">Oldest</option>
            <option value="amount:desc">Amount ↓</option>
            <option value="amount:asc">Amount ↑</option>
          </select>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <th className="py-2 pr-4">Title</th>
              <th className="py-2 pr-4">Category</th>
              <th className="py-2 pr-4">Paid</th>
              <th className="py-2 pr-4">Amount</th>
              <th className="py-2 pr-4">Tax %</th>
              <th className="py-2 pr-4">Total</th>
              <th className="py-2 pr-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map(x => (
              <tr key={x._id} className="border-b">
                <td className="py-2 pr-4">{x.title}</td>
                <td className="py-2 pr-4">{x.category}</td>
                <td className="py-2 pr-4">{x.isPaid ? "Yes" : "No"}</td>
                <td className="py-2 pr-4">{x.amount.toFixed(2)}</td>
                <td className="py-2 pr-4">{x.taxRate.toFixed(2)}</td>
                <td className="py-2 pr-4 font-medium">{x.totalWithTax.toFixed(2)}</td>
                <td className="py-2 pr-4">
                  <button className="px-2 py-1 border rounded mr-2" onClick={()=>edit(x)}>Edit</button>
                  <button className="px-2 py-1 border rounded" onClick={()=>remove(x._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination page={page} totalPages={totalPages} onPage={setPage} />
    </div>
  );
}
