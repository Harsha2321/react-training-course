import Profile from "./components/profile";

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
    </article>
  );
}

export default App;
