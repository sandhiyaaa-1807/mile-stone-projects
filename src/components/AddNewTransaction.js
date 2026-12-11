import { useState } from "react";

function AddNewTransaction({ onAdd }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !description.trim() ||
      !amount ||
      !category ||
      !date
    ) {
      setError("Please fill in all the fields.");
      return;
    }

    if (Number(amount) <= 0 || !Number.isFinite(Number(amount))) {
      setError("Amount must be a positive number.");
      return;
    }

    const newTransaction = {
      id: Date.now(),
      description: description.trim(),
      amount: Number(amount),
      type,
      category,
      date
    };

    onAdd(newTransaction);

    setDescription("");
    setAmount("");
    setType("expense");
    setCategory("");
    setDate("");
    setError("");
  };

  return (
    <div className="form-section">

      <h2>Add New Transaction</h2>
      <hr />

      <form onSubmit={handleSubmit}>

        <label>Description</label>
        <input
          type="text"
          placeholder="Enter description..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <label>Amount</label>
        <input
          type="number"
          min="0.01"
          step="0.01"
          placeholder="Enter amount..."
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <label>Transaction Type</label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <label>Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Select Category</option>
          <option value="Food">Food</option>
          <option value="Shopping">Shopping</option>
          <option value="Salary">Salary</option>
          <option value="Education">Education</option>
          <option value="Transport">Transport</option>
          <option value="Bills">Bills</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Other">Other</option>
        </select>

        <label>Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        {error && (
          <p className="error-message">{error}</p>
        )}

        <button type="submit">
          Add Transaction
        </button>

      </form>

    </div>
  );
}

export default AddNewTransaction;