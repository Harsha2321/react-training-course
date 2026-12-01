// CreateContext : this creates a shared space to store all the datas that multiple components need to access 
// useReducer returns the state and dispatch

import { createContext, useReducer } from "react";  
import counterReducer from "../reducer/counterReducer";


const CounterContext = createContext();

export const CounterProvider = ({children}) =>{

    const [count, dispatch] = useReducer(counterReducer, 0);  // returns two things count - current value , dispatch - send action to the reducer  0 - initial value

    return (
        <CounterContext.Provider value={{count, dispatch}}>
            {children}  
        </CounterContext.Provider>  // Context Provider shares both count and dispatch we can name the {children} anything we want like {myComponents} ... but wee need to pass it explicitly but children is automatically populated
    )
}

export default CounterContext;
