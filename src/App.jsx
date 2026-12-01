import Profile from "./components/profile.jsx";
import ToDo from "./components/toDo.jsx";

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
    </article>
  );
}

export default App;
