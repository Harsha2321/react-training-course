
import ComponentA from "./components/ComponentA";
import ComponentB from "./components/ComponentB";
import ComponentC from "./components/ComponentC";

import TodoList from "./components/TodoList";

import { CounterProvider } from "./context/CounterContext";
import CounterDisplay from "./components/CounterDisplay";
import CounterControls from "./components/CounterControls";
import CounterSummary from "./components/CounterSummary";

import OTPVerification from "./components/OTPVerification";

function App() {

  return (
    <div>

      {/*
        <h1>React Parent and Child Components</h1>
        <ComponentA />
        <ComponentB />
        <ComponentC />

        <TodoList />

        <CounterProvider>
          <div className="card">
            <CounterDisplay />
            <CounterControls />
            <CounterSummary />
          </div>
        </CounterProvider>
      */}

      <OTPVerification />

    </div>
  );
}

export default App;
