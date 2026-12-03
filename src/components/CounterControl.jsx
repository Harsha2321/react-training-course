import { useContext } from "react";
import CounterContext from "../context/CounterContext";

export default function CounterControl() {

    const { dispatch } = useContext(CounterContext);

    return (
        <div className="btn-container">
            <button style={{ fontSize: "20px", padding: "10px", margin: "5px", width: "Auto", borderRadius: "5px" }} onClick={() => dispatch({ type: "INCREMENT" })}>
                Increment
            </button>

            <button style={{ fontSize: "15px", padding: "10px",margin: "5px", borderRadius: "5px", color: "white", backgroundColor: "red" }} onClick={() => dispatch({ type: "RESET" })}>
                Reset
            </button>

            <button style={{ fontSize: "20px", padding: "10px", margin: "5px", borderRadius: "5px" }}onClick={() => dispatch({ type: "DECREMENT" })}>
                Decrement
            </button>

        </div>
    );
}