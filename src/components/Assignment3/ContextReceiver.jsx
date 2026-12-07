import { useContext } from "react"
import { counterContext } from "./ContextProvider"

export default function ContextReceiver() {
    var context = useContext(counterContext);

    return (
        <div>
            <p style={{ fontSize: '21px', margin: '24px 0', color: 'lightgoldenrodyellow', fontWeight: 'bold' }}>Count : {context.state.count}</p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                <button onClick={() => context.dispatch({ type: 'INCREMENT' })}>INCREMENT</button>
                <button onClick={() => context.dispatch({ type: 'DECREMENT' })}>DECREMENT</button>
                <button onClick={() => context.dispatch({ type: 'RESET' })}>RESET</button>
                <button onClick={() => context.dispatch({ type: 'INCREMENT_BY_5' })}>INCREMENT_BY_5</button>
                <button onClick={() => context.dispatch({ type: 'DECREMENT_BY_5' })}>DECREMENT_BY_5</button>
            </div>
        </div>
    )
}