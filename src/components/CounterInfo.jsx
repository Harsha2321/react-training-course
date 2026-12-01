import { useContext } from "react"
import CounterContext from "../context/CounterContext"

export default function CounterInfo() {

    const {count} = useContext(CounterContext);

  return (
    <div className="counter-info"> 
        <h1>Counter Info</h1>
        <h2>Component</h2>
        <br></br>
        <p>Counter Value : {count} </p>   
     </div>
  )
}

// in the counter Value it shows the shared count value from the context
