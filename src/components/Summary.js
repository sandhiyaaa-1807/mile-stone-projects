function Summary({ income, expense }) {
  return (
    <div className="summary">
      <div className="summary-card">
        <h3>INCOME</h3>
        <p className="income">
          +₹{income.toFixed(2)}
        </p>
      </div>

      <div className="summary-card">
        <h3>EXPENSE</h3>
        <p className="expense">
          -₹{expense.toFixed(2)}
        </p>
      </div>
    </div>
  );
}

export default Summary;