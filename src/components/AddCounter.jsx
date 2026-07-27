import { useState } from "react";
import { useDispatch } from "react-redux";
import { addCounter } from "../store/counterSlice";

function AddCounter() {
  const dispatch = useDispatch();
  const [name, setName] = useState("");
  const [focused, setFocused] = useState(false);

  function handleAdd() {
    if (name.trim() === "") return;
    dispatch(addCounter(name.trim()));
    setName("");
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") handleAdd();
  }

  return (
    <div style={styles.wrapper}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        onKeyDown={handleKeyDown}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder="New counter name…"
        style={{
          ...styles.input,
          borderColor: focused ? "var(--text)" : "var(--border)",
        }}
      />
      <button
        onClick={handleAdd}
        disabled={name.trim() === ""}
        style={{
          ...styles.button,
          opacity: name.trim() === "" ? 0.4 : 1,
          cursor: name.trim() === "" ? "not-allowed" : "pointer",
        }}
      >
        Add
      </button>
    </div>
  );
}

const styles = {
  wrapper: {
    display: "flex",
    gap: "10px",
    marginBottom: "28px",
  },
  input: {
    flex: 1,
    padding: "10px 14px",
    fontSize: "14px",
    borderRadius: "8px",
    border: "1px solid",
    background: "var(--surface)",
    color: "var(--text)",
    outline: "none",
    transition: "border-color 0.15s",
    fontFamily: "inherit",
  },
  button: {
    padding: "10px 20px",
    background: "var(--text)",
    color: "var(--bg)",
    fontWeight: "500",
    fontSize: "14px",
    border: "none",
    borderRadius: "8px",
    fontFamily: "inherit",
    transition: "opacity 0.15s",
    letterSpacing: "0.1px",
  },
};

export default AddCounter;
