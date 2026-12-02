import react, {useContext} from 'react';
import {CounterContext} from './CounterContext';

const CounterDisplay = () => {
    const {state} = useContext(CounterContext);
    return (
        <div>
            <h2>Current Count: {state.count}</h2>
        </div>
    );
}

export default CounterDisplay;