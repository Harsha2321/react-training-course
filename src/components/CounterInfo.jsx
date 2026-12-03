import { useContext } from "react";
import CounterContext from "../context/CounterContext";

export default function CounterInfo() {

    const { count } = useContext(CounterContext);

    return (
        <div>
            <h3>Counter Info</h3>
            <p>Shared Counter Value: {count}</p>
        </div>
    );
}