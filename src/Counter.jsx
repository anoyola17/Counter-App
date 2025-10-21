// Imports React and the useState hook
import React, {useState} from "react";

function Counter(){
    // This declares a state variable count (initializes count to 0)
    const [count, setCount] = useState(0);

    // When clicked, it runs the incrementNumber function.
    const incrementNumber = () => {
        setCount(count + 1);
    }
    // When clicked, it runs the decrementNumber function
    const decrementNumber = () => {
        setCount(count - 1);
    }
    // Reset to the starting point 
    const reset = () => {
        setCount(0)
    }

// Return (render on the screen)
return (
    <div>
        <h1> {count}</h1>
        <button onClick={decrementNumber}>Decrement ⬇️</button>
        <button onClick={reset}>Reset</button>
        <button onClick={incrementNumber}>Increment ⬆️</button>
    </div>
)}

// Can be used in other parts of the React application
export default Counter