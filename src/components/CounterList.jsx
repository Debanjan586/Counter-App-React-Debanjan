import { useSelector } from "react-redux";
import CounterCard from "./CounterCard";

function CounterList() {
  const counters = useSelector((state) => state.counter.list);

  if (counters.length === 0) {
    return (
      <div style={styles.empty}>
        <p style={styles.emptyText}>No counters yet.</p>
        <p style={styles.emptyHint}>Add one above to get started.</p>
      </div>
    );
  }

  return (
    <div style={styles.grid}>
      {counters.map((item) => (
        <CounterCard key={item.id} item={item} />
      ))}
    </div>
  );
}

const styles = {
  empty: {
    padding: "64px 0",
    textAlign: "center",
  },
  emptyText: {
    fontSize: "15px",
    color: "var(--muted)",
    marginBottom: "4px",
  },
  emptyHint: {
    fontSize: "13px",
    color: "var(--border)",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))",
    gap: "12px",
  },
};

export default CounterList;
