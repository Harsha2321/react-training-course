import { useContext } from "react";
import { CounterContext } from "../context/CounterContext";

export default function CounterSummary() {
  const { state } = useContext(CounterContext);
  return (
    <p className="summary">
      Current value (from another component): <strong>{state.count}</strong>
    </p>
  );
}