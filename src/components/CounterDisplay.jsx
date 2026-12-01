import { useContext } from "react"
import CounterContext from "../context/CounterContext"

export default function CounterDisplay() {

    const {count} = useContext(CounterContext); // access the shared data from the context {count} - extract the  value from it 

    return (
        <div className="counter-display">
            <h2> {count}</h2> 
        </div>                                // here we display the value from shared space
    )
}

