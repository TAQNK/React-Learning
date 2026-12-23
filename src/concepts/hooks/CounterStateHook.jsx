import { useState } from "react"
import Demo_Child from "./Demo_Child";

const CounterStateHook = ()=>{
    const [count , setCount] = useState(0);
    function increment(){
        setCount(count +1);
    }
    function decrement(){
        setCount(count - 1);
    }

    function reset(){
        setCount(0)
    }
    // only this component will render again whenever the state updates.
    // re - render is like calling the function again and again .

    console.log("useState Component.");
    return(
        <div className="counterApp">
            <div>{count}</div>
            <div className="countActions">
                <button onClick={increment}>
                    Increment
                </button>

                 <button onClick={decrement}>
                    Decrement
                </button>
                 <button onClick={reset}>
                    Reset
                </button>
            </div>
            {/* When this component re renders the child component will also re-renders. */}
            <Demo_Child/>
        </div>
    )
}

export default CounterStateHook;