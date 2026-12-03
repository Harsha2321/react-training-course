import "./App.css";
import "./Todo.css";
// import List from "./List";
// import Profile from "./Profile";
import Task1 from "./Task1";
import Todo from "./pages/Todo";
import { CounterProvider } from "./context/CounterContext";
import CounterDisplay from "./components/CounterDisplay";
import CounterControls from "./components/CounterControl";
import CounterInfo from "./components/CounterInfo";

function App() {
  return (
    <article>
      {/* <h4>React Task 1</h4>
      <Task1 />
      <h4>React Task 2</h4>
      <Todo /> */}
         <CounterProvider>
            <h4>Counter Application</h4>
            <CounterDisplay />
            <CounterControls />
            <CounterInfo />
        </CounterProvider>
    </article>
  );
}

export default App;
