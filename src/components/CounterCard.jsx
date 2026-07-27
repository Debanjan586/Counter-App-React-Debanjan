import { useState } from "react";
import { useDispatch } from "react-redux";
import {
  increment,
  decrement,
  resetCounter,
  deleteCounter,
  updateName,
} from "../store/counterSlice";

function CounterCard({ item }) {
  const dispatch = useDispatch();
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState(item.name);

  function handleSave() {
    if (editName.trim() === "") return;
    dispatch(updateName({ id: item.id, newName: editName.trim() }));
    setEditing(false);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") {
      setEditName(item.name);
      setEditing(false);
    }
  }

  const valueColor =
    item.value > 0 ? "var(--green)" : item.value < 0 ? "var(--red)" : "var(--muted)";

  return (
    <div style={styles.card}>

      <div style={styles.top}>
        {editing ? (
          <div style={styles.editRow}>
            <input
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
              style={styles.editInput}
            />
            <button onClick={handleSave} style={styles.saveBtn}>✓</button>
          </div>
        ) : (
          <span onClick={() => setEditing(true)} style={styles.name} title="Click to rename">
            {item.name}
          </span>
        )}
        <button onClick={() => dispatch(deleteCounter(item.id))} style={styles.deleteBtn} title="Remove">
          ×
        </button>
      </div>

      <span style={{ ...styles.value, color: valueColor }}>
        {item.value > 0 ? `+${item.value}` : item.value}
      </span>

      <div style={styles.controls}>
        <button onClick={() => dispatch(decrement(item.id))} style={ctrlBtn()}>−</button>
        <button onClick={() => dispatch(resetCounter(item.id))} style={{ ...ctrlBtn(), fontSize: "11px", letterSpacing: "0.05em" }}>RST</button>
        <button onClick={() => dispatch(increment(item.id))} style={ctrlBtn()}>+</button>
      </div>

    </div>
  );
}

function ctrlBtn() {
  return {
    flex: 1,
    height: "36px",
    borderRadius: "6px",
    border: "1px solid var(--border)",
    background: "var(--bg)",
    color: "var(--text)",
    fontWeight: "600",
    fontSize: "16px",
    cursor: "pointer",
    fontFamily: "inherit",
    transition: "background 0.1s",
  };
}

const styles = {
  card: {
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: "12px",
    padding: "16px",
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    gap: "14px",
  },
  top: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "8px",
  },
  editRow: {
    display: "flex",
    gap: "6px",
    flex: 1,
  },
  editInput: {
    flex: 1,
    padding: "4px 8px",
    borderRadius: "6px",
    border: "1px solid var(--text)",
    fontSize: "13px",
    outline: "none",
    background: "var(--bg)",
    color: "var(--text)",
    fontFamily: "inherit",
  },
  saveBtn: {
    padding: "4px 10px",
    background: "var(--text)",
    color: "var(--bg)",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
    fontFamily: "inherit",
  },
  name: {
    fontWeight: "500",
    fontSize: "14px",
    color: "var(--text)",
    cursor: "pointer",
    flex: 1,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    borderBottom: "1px dashed var(--border)",
    paddingBottom: "1px",
  },
  deleteBtn: {
    background: "none",
    border: "none",
    color: "var(--muted)",
    fontSize: "18px",
    lineHeight: 1,
    cursor: "pointer",
    padding: "0 2px",
    fontFamily: "inherit",
    flexShrink: 0,
  },
  value: {
    fontSize: "44px",
    fontWeight: "600",
    letterSpacing: "-1px",
    lineHeight: 1,
    textAlign: "center",
    fontVariantNumeric: "tabular-nums",
  },
  controls: {
    display: "flex",
    gap: "6px",
  },
};

export default CounterCard;
