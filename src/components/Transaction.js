function Transaction({ transaction, onDelete }) {
  const isIncome = transaction.type === "income";

  return (
    <div className={`transaction ${isIncome ? "income-border" : "expense-border"}`}>

      <div className="transaction-details">
        <h4>{transaction.description}</h4>
        <p>{transaction.category}</p>
        <small>{transaction.date}</small>
      </div>

      <div className="transaction-actions">
        <span className={isIncome ? "income" : "expense"}>
          {isIncome ? "+" : "-"}₹{transaction.amount.toFixed(2)}
        </span>

        <button
          className="delete-btn"
          onClick={() => onDelete(transaction.id)}
        >
          Delete
        </button>
      </div>

    </div>
  );
}

export default Transaction;