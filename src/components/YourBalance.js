function YourBalance({ balance }) {
  return (
    <div className="balance-card">
      <p>YOUR BALANCE</p>
      <h1>
        ₹{balance.toFixed(2)}
      </h1>
    </div>
  );
}

export default YourBalance;