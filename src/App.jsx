import { useState, useRef, useEffect } from "react";
import "./App.css";
import Cart from "./Cart";
import List from "./List";
import Profile from "./Profile";
import TaskApp from "./TaskManagement";
import { UserContext } from "./UserContext";
function App() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [user, setUser] = useState({ name: "Ravi", company: "Cloud Odyssey" });
  const inputRef = useRef(null);
  const clicks = useRef(0);
  const [count, setCount] = useState(0);

  const fullName = firstName + " " + lastName;

  function handleFirstNameChange(e) {
    setFirstName(e.target.value);
  }

  function handleLastNameChange(e) {
    setLastName(e.target.value);
  }

  function updateUser() {
    setUser((prev) => ({
      ...prev,
      name: "Ramesh",
    }));
  }

  useEffect(() => {
    callServerAPI();
    document.title = `You clicked ${count} times`;
    return () => {
      console.log("Cleanup function called");
    }
  }, [count]);

  function callServerAPI() {
    const response = fetch('https://jsonplaceholder.typicode.com/posts/1')
  .then(response => response.json())
  .then(json => console.log(json))
    

  }

  return (
    <>
      <div>
        <h1>React</h1>
        <input ref={inputRef} placeholder="Focus me" />
        <button onClick={() => inputRef.current.focus()}>Focus Input</button>
        <button onClick={() => setCount(count + 1)}>Update Count</button>
        

       
      </div>
      {/* <Profile /> */}
      {/* <List />  */}
      {/* <Cart /> */}
      {/* <h2>Let’s check you in</h2>
      <label>
        First name: <input value={firstName} onChange={handleFirstNameChange} />
      </label>
      <label>
        Last name: <input value={lastName} onChange={handleLastNameChange} />
      </label>
      <p>
        Full Name: <b>{fullName}</b>
      </p> */}
      {/* <button onClick={updateUser}>Update Context </button>
      <UserContext.Provider value={user}>
        <Profile />
      </UserContext.Provider> */}
      {/* <TaskApp /> */}
    </>
  );
}

export default App;
