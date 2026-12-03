import { useContext } from "react";
import CounterContext from "../context/CounterContext";

export default function CounterDisplay() {

    const { count } = useContext(CounterContext);

    return (
        <div className="counter-display" >
            <h2 style={{ fontSize: "30px"}}>Current Count: {count}</h2>
        </div>
    );
}