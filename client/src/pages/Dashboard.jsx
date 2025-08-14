import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <ExpenseForm />
      <ExpenseList />
    </div>
  );
}
