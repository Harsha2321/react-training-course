import { createContext, useReducer } from "react";
import counterReducer from "../reducer/CounterReducer";

const CounterContext = createContext();
export const CounterProvider = ({ children }) => {

    const [count, dispatch] = useReducer(counterReducer, 0);

    return (
        <CounterContext.Provider value={{ count, dispatch }}>
            {children}
        </CounterContext.Provider>
    );
};

export default CounterContext;