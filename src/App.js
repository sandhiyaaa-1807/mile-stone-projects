import React, { useState } from "react";
import "./App.css";

import YourBalance from "./components/YourBalance";
import Summary from "./components/Summary";
import History from "./components/History";
import AddNewTransaction from "./components/AddNewTransaction";

function App() {

  const [transactions, setTransactions] = useState([
    {
      id: 1,
      description: "Groceries",
      amount: 500,
      type: "expense",
      category: "Food",
      date: "2026-12-01"
    },
    {
      id: 2,
      description: "Salary",
      amount: 23000,
      type: "income",
      category: "Salary",
      date: "2026-12-02"
    },
    {
      id: 3,
      description: "Phone",
      amount: 1000,
      type: "expense",
      category: "Shopping",
      date: "2026-12-03"
    }
  ]);

  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);

  const expense = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);

  const balance = income - expense;

  const addTransaction = (newTransaction) => {
    setTransactions((prev) => [
      ...prev,
      newTransaction
    ]);
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  return (
    <div className="container">

      <h1>Expense Tracker</h1>

      <YourBalance balance={balance} />

      <Summary
        income={income}
        expense={expense}
      />

      <History
        transactions={transactions}
        onDelete={deleteTransaction}
      />

      <AddNewTransaction
        onAdd={addTransaction}
      />

    </div>
  );
}

export default App;
