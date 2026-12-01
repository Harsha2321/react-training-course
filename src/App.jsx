import { CounterProvider } from "./components/counterCompnent.jsx";
import ToDo from "./components/toDo.jsx";
import Profile from "./components/profile.jsx";
import CounterComponent from "./components/counterCompnent.jsx";

function App() {
  return (
    <article>
      <Profile
        user={{
          Name: "Dheesna",
          Role: "Salesforce Developer",
          Department: "SFCC",
        }}
      ></Profile>
      <ToDo></ToDo>
      <CounterProvider>
        <div>
          <h1>React Counter Application</h1>
          <CounterComponent />
        </div>
      </CounterProvider>
    </article>
  );
}

export default App;
