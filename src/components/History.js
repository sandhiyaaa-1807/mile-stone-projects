import Transaction from "./Transaction";
import EmptyState from "./EmptyState";

function History({ transactions, onDelete }) {
  return (
    <div className="history-section">

      <h2>Transaction History</h2>

      <hr />

      {transactions.length === 0 ? (
        <EmptyState />
      ) : (
        transactions.map((transaction) => (
          <Transaction
            key={transaction.id}
            transaction={transaction}
            onDelete={onDelete}
          />
        ))
      )}

    </div>
  );
}

export default History;