import { Provider } from "react-redux";
import store from "./store/store";
import Header from "./components/Header";
import AddCounter from "./components/AddCounter";
import CounterList from "./components/CounterList";

function App() {
  return (
    <Provider store={store}>
      <div style={styles.page}>
        <div style={styles.container}>
          <Header />
          <AddCounter />
          <CounterList />
        </div>
      </div>
    </Provider>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "var(--bg)",
    padding: "48px 20px 64px",
  },
  container: {
    maxWidth: "680px",
    margin: "0 auto",
  },
};

export default App;
