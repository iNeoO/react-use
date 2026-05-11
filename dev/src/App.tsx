import { useCount } from "@react-use/sensors";
import "./App.css";

function App() {
  const [count, increment, decrement] = useCount(0);

  return (
    <div>
      <button type="button" onClick={decrement}>
        -
      </button>
      <span>{count}</span>
      <button type="button" onClick={increment}>
        +
      </button>
    </div>
  );
}

export default App;
