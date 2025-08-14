import { Expense, CATEGORIES } from "../models/Expense.js";
import { calcTotalWithTax } from "../utils/calculateTotal.js";

export const createExpense = async (req, res) => {
  try {
    const { title, category, isPaid=false, amount, taxRate } = req.body;
    if (!title || !category || amount === undefined || taxRate === undefined)
      return res.status(400).json({ message: "Missing required fields" });
    if (!CATEGORIES.includes(category)) return res.status(400).json({ message: "Invalid category" });
    const totalWithTax = calcTotalWithTax(amount, taxRate);
    const exp = await Expense.create({
      userId: req.user.id, title, category, isPaid, amount, taxRate, totalWithTax
    });
    res.status(201).json(exp);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const getExpenses = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit) || 10));
    const { category, search, sort="createdAt:desc" } = req.query;

    const q = { userId: req.user.id };
    if (category) q.category = category;
    if (search) q.title = { $regex: search, $options: "i" };

    const [sortField, sortDir] = sort.split(":");
    const sortSpec = { [sortField]: sortDir === "asc" ? 1 : -1 };

    const total = await Expense.countDocuments(q);
    const items = await Expense.find(q).sort(sortSpec).skip((page-1)*limit).limit(limit);

    res.json({
      items, page, limit, total, totalPages: Math.ceil(total/limit)
    });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const getExpense = async (req, res) => {
  try {
    const exp = await Expense.findOne({ _id: req.params.id, userId: req.user.id });
    if (!exp) return res.status(404).json({ message: "Not found" });
    res.json(exp);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const updateExpense = async (req, res) => {
  try {
    const { title, category, isPaid, amount, taxRate } = req.body;
    const patch = {};
    if (title !== undefined) patch.title = title;
    if (category !== undefined) patch.category = category;
    if (isPaid !== undefined) patch.isPaid = isPaid;
    if (amount !== undefined) patch.amount = amount;
    if (taxRate !== undefined) patch.taxRate = taxRate;

    if (patch.amount !== undefined || patch.taxRate !== undefined) {
      const current = await Expense.findOne({ _id: req.params.id, userId: req.user.id });
      if (!current) return res.status(404).json({ message: "Not found" });
      const a = patch.amount !== undefined ? patch.amount : current.amount;
      const t = patch.taxRate !== undefined ? patch.taxRate : current.taxRate;
      patch.totalWithTax = calcTotalWithTax(a, t);
    }

    const updated = await Expense.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { $set: patch },
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Not found" });
    res.json(updated);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const deleteExpense = async (req, res) => {
  try {
    const r = await Expense.deleteOne({ _id: req.params.id, userId: req.user.id });
    if (r.deletedCount === 0) return res.status(404).json({ message: "Not found" });
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
