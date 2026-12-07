import Parent from "./components/Assignment1/Parent";
import TodoList from "./components/Assignment2/TodoList";
import ContextProvider from "./components/Assignment3/ContextProvider";
import ContextReceiver from "./components/Assignment3/ContextReceiver";

export default function App() {
  return (
    <div style={{ marginBottom: '50px' }}>
      <Parent />
      <TodoList />
      <ContextProvider>
        <ContextReceiver />
      </ContextProvider>
    </div>
  )
}