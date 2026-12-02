import React from "react";  
import {ContextProvider} from './CounterContext';
import CounterDisplay from './CounterDisplay';
import CounterButtons from './CounterButtons';

const App = ()=>{

  return(
        <div>
            <h1>Counter App</h1>
            <ContextProvider>
               <CounterButtons/>
               <CounterDisplay/>
            </ContextProvider>
        </div>
  )
}
export default App;