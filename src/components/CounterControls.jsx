import { useContext } from "react";
import { CounterContext } from "../context/CounterContext";

export default function CounterControls() {
  const { dispatch } = useContext(CounterContext);

  return (
    <div className="controls">
      <button className="btn dec" onClick={() => dispatch({ type: "DECREMENT" })}>
        -1
      </button>
      <button className="btn reset" onClick={() => dispatch({ type: "RESET" })}>
        Reset
      </button>
      <button className="btn inc" onClick={() => dispatch({ type: "INCREMENT" })}>
        +1
      </button>
    </div>
  );
}