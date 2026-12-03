import { useReducer } from "react";
import { Child } from "./Child";
import { myContext } from "./MyContext";

export function Task() {
    const initialState = 0;
    const reducer = (state, action) => {
        switch (action.type) {
            case "INCREASE":
                return state + 1;
            case "DECREASE":
                return state - 1;
            case "RESET":
                return initialState;
            default:
                return state;
        }
    };
    const [state, dispatch] = useReducer(reducer, initialState);

    return (
        <div style={{ display: "flex", alignItems: "center", flexDirection: "column", gap: "10px", margin: "auto" }}>
            <myContext.Provider value={{ count: state }}>
                <Child />
            </myContext.Provider>
            <div style={{ display: "flex", gap: "10px" }}> 
                <button onClick={() => dispatch({ type: "INCREASE" })} style={{ cursor: "pointer" }}>Increase</button>
                <button onClick={() => dispatch({ type: "DECREASE" })} style={{ cursor: "pointer" }}>Decrease</button>
                <button onClick={() => dispatch({ type: "RESET" })} style={{ cursor: "pointer" }}>Reset</button>
            </div>
        </div>
    )
}