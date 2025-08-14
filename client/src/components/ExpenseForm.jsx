import { useEffect, useState } from "react";
import api from "../services/api";

const CATEGORIES = ["Food","Transport","Bills","Shopping","Entertainment","Misc"];

export default function ExpenseForm() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [isPaid, setIsPaid] = useState(false);
  const [amount, setAmount] = useState("");
  const [taxRate, setTaxRate] = useState("");
  const [total, setTotal] = useState(0);
  const [editingId, setEditingId] = useState(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const a = parseFloat(amount || 0);
    const t = parseFloat(taxRate || 0);
    const tot = a + (a * t) / 100;
    setTotal(Number.isFinite(tot) ? tot.toFixed(2) : "0.00");
  }, [amount, taxRate]);

  const reset = () => {
    setTitle(""); setCategory(CATEGORIES[0]); setIsPaid(false);
    setAmount(""); setTaxRate(""); setEditingId(null);
  };

  const submit = async (e) => {
    e.preventDefault();
    const payload = { title, category, isPaid, amount: Number(amount), taxRate: Number(taxRate) };
    try {
      if (editingId) {
        await api.put(`/expenses/${editingId}`, payload);
        setMsg("Updated");
      } else {
        await api.post("/expenses", payload);
        setMsg("Created");
      }
      reset();
      window.dispatchEvent(new Event("expenses:refresh"));
    } catch (e) {
      setMsg(e.response?.data?.message || "Error");
    } finally {
      setTimeout(()=>setMsg(""), 2000);
    }
  };

  useEffect(() => {
    const handler = (e) => {
      if (e.detail?.edit) {
        const x = e.detail.edit;
        setTitle(x.title); setCategory(x.category); setIsPaid(!!x.isPaid);
        setAmount(x.amount); setTaxRate(x.taxRate); setEditingId(x._id);
      }
    };
    window.addEventListener("expenses:edit", handler);
    return () => window.removeEventListener("expenses:edit", handler);
  }, []);

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="font-semibold mb-3">{editingId ? "Edit Expense" : "Add Expense"}</h2>
      <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-6 gap-3">
        <input className="border p-2 rounded col-span-2" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} required />
        <select className="border p-2 rounded" value={category} onChange={e=>setCategory(e.target.value)}>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
        <input type="number" step="0.01" className="border p-2 rounded" placeholder="Amount" value={amount} onChange={e=>setAmount(e.target.value)} required />
        <input type="number" step="0.01" className="border p-2 rounded" placeholder="Tax %" value={taxRate} onChange={e=>setTaxRate(e.target.value)} required />
        <label className="flex items-center gap-2"><input type="checkbox" checked={isPaid} onChange={e=>setIsPaid(e.target.checked)} /> Paid</label>
        <div className="md:col-span-6 flex items-center justify-between">
          <div className="text-sm text-gray-600">Total with Tax: <b>{total}</b></div>
          <button className="bg-black text-white px-4 py-2 rounded">{editingId ? "Update" : "Create"}</button>
        </div>
      </form>
      {msg && <div className="text-sm mt-2">{msg}</div>}
    </div>
  );
}
