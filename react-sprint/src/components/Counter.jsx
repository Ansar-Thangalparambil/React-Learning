import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(c => c + 1);
  }

  function decrement() {
    setCount(c => (c > 0 ? c - 1 : 0));
  }

  function reset() {
    setCount(0);
  }

  return (
    <div style={{ marginTop: 16 }}>
      <h2>Counter</h2>
      <p>Count: {count}</p>
      <button onClick={increment}>+1</button>
      <button onClick={decrement}>-1</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
