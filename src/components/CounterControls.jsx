import { useContext } from "react"
import CounterContext from "../context/CounterContext"

export default function CounterControls() {

    const { dispatch } = useContext(CounterContext);

    return (
        <div className="counter-controls">
            <button className="btn-increment"
                onClick={() => dispatch({ type: "INCREMENT" })}>
                Increment
            </button>
            <button className="btn-reset"
                onClick={() => dispatch({ type: "RESET" })}>
                Reset
            </button>
            <button className="btn-decrement"
                onClick={() => dispatch({ type: "DECREMENT" })}>
                Decrement
            </button>
        </div>
    )
}

// dispatch({type: "...."})  - sends the Button action to the reducer.