import { useContext } from "react";
import { CounterContext } from "../context/CounterContext";

export default function CounterDisplay() {
  const { state } = useContext(CounterContext);

  const colorClass =
    state.count > 0 ? "positive" : state.count < 0 ? "negative" : "";

  return (
    <>
      <h2 className="title">Counter App</h2>
      <h1 className={`count ${colorClass}`}>{state.count}</h1>
    </>
  );
}