import { createContext, useReducer } from "react"

export const counterContext = createContext();

export default function ContextProvider({ children }) {
    const initialState = {
        count: 0
    };

    function reducerFun(state, action) {
        switch (action.type) {
            case 'INCREMENT':
                return { count : state.count + 1 }
            case 'DECREMENT':
                return { count : state.count - 1 }
            case 'RESET':
                return { count : 0 }
            case 'INCREMENT_BY_5':
                return { count : state.count + 5 }
            case 'DECREMENT_BY_5':
                return { count : state.count - 5 }
            default:
                return state
        }
    }

    const [state, dispatch] = useReducer(reducerFun, initialState);

    const values = {
        state,
        dispatch
    }

    return (
        <div className="assignment-section">
            <h1>Assignment - 3</h1>
            <h2>Simple counter App using useContext and useReducer</h2>

            <counterContext.Provider value={values}>
                { children }
            </counterContext.Provider>
        </div>
    )
}