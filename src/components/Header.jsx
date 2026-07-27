import { useSelector } from "react-redux";

function Header() {
  const counters = useSelector((state) => state.counter.list);
  const total = counters.reduce((sum, c) => sum + c.value, 0);

  return (
    <div style={styles.wrapper}>
      <div>
        <h1 style={styles.title}>Counters</h1>
        <p style={styles.subtitle}>Debanjan's — Redux Toolkit</p>
      </div>
      <div style={styles.badge}>
        <span style={styles.badgeLabel}>Grand total</span>
        <span style={{
          ...styles.badgeValue,
          color: total > 0 ? "var(--green)" : total < 0 ? "var(--red)" : "var(--muted)"
        }}>
          {total > 0 ? `+${total}` : total}
        </span>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "36px",
    paddingBottom: "28px",
    borderBottom: "1px solid var(--border)",
  },
  title: {
    fontSize: "32px",
    fontWeight: "600",
    letterSpacing: "-0.5px",
    color: "var(--text)",
    marginBottom: "4px",
  },
  subtitle: {
    fontSize: "13px",
    color: "var(--muted)",
    letterSpacing: "0.2px",
  },
  badge: {
    textAlign: "right",
  },
  badgeLabel: {
    display: "block",
    fontSize: "11px",
    fontWeight: "500",
    color: "var(--muted)",
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    marginBottom: "2px",
  },
  badgeValue: {
    display: "block",
    fontSize: "28px",
    fontWeight: "600",
    letterSpacing: "-0.5px",
    lineHeight: 1,
  },
};

export default Header;
