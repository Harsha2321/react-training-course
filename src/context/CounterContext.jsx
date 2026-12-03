// CreateContext : this creates a shared space to store all the datas that multiple components need to access 
// useReducer returns the state and dispatch

import { createContext, useReducer, useEffect } from "react";  
import counterReducer from "../reducer/counterReducer";


const CounterContext = createContext();



export const CounterProvider = ({children}) =>{

    const [count, dispatch] = useReducer(counterReducer, 0);  // returns two things count - current value , dispatch - send action to the reducer  0 - initial value

    useEffect(() => {
        console.log("count value changed cuz of dispatch action", count);  // this useEffect will run whenever the count value changes,This is how we useEffect for side effects.
    }, [count]);

    return (
        <CounterContext.Provider value={{count, dispatch}}>
            {children}  
        </CounterContext.Provider>  // Context Provider shares both count and dispatch we can name the {children} anything we want like {myComponents} ... but wee need to pass it explicitly but children is automatically populated
    )
}

export default CounterContext;
