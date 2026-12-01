import { useContext, useReducer } from "react";
import { CounterContext } from "../contextProviders/counterContext";

// Reducer function
const counterReducer = (state, action) => {
  switch (action.type) {
    case "INCREMENT":
      return state + 1;

    case "DECREMENT":
      return state - 1;

    case "RESET":
      return 0;

    default:
      return state;
  }
};

// Context Provider
export const CounterProvider = ({ children }) => {
  const [count, dispatch] = useReducer(counterReducer, 0);

  return (
    <CounterContext.Provider value={{ count, dispatch }}>
      {children}
    </CounterContext.Provider>
  );
};

export default function CounterComponent() {
  const { count, dispatch } = useContext(CounterContext);
  return (
    <>
      <div>
        <h2>Current Count: {count}</h2>
      </div>
      <div>
        <button onClick={() => dispatch({ type: "INCREMENT" })}>
          Increment (+)
        </button>

        <button onClick={() => dispatch({ type: "DECREMENT" })}>
          Decrement (-)
        </button>

        <button onClick={() => dispatch({ type: "RESET" })}>Reset</button>
      </div>
    </>
  );
}
