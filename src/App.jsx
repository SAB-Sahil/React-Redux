import { use, useState } from "react";
import "./App.css";
import { useDispatch, useSelector } from "react-redux";
import {
  add,
  minus,
  reset,
  incrementByAmount,
} from "./features/counter/CounterSlice";

function App() {
  const [num, setNum] = useState(0);
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  function handleIncrement() {
    dispatch(add());
  }

  function handleDecrement() {
    dispatch(minus());
  }

  function handleReset() {
    dispatch(incrementByAmount(num));
  }

  return (
    <>
      <div className="card">
        <div> Actually Count : {count}</div>

        <button onClick={handleIncrement}>+ </button>
        <button onClick={handleDecrement}>-</button>
        <button onClick={handleReset}>Reset</button>
        <input type="number" placeholder="Enter Amount" onChange={(e) => setNum(e.target.value)} />
      </div>
    </>
  );
}

export default App;
