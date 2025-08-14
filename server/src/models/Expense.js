import mongoose from "mongoose";

const categories = ["Food", "Transport", "Bills", "Shopping", "Entertainment", "Misc"];

const ExpenseSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, enum: categories, required: true },
    isPaid: { type: Boolean, default: false, required: true },
    amount: { type: Number, required: true, min: 0 },
    taxRate: { type: Number, required: true, min: 0, max: 100 },
    totalWithTax: { type: Number, required: true }
  },
  { timestamps: true }
);

export const CATEGORIES = categories;
export const Expense = mongoose.model("Expense", ExpenseSchema);
