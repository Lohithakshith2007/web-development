import { useState } from "react";

function useCounter(initial=0){
    const [count,setCount]=useState(initial)
    const increment=()=>setCount(p=>p+1)
    const decrement=()=>setCount(p=>p-1)
    const reset=()=>setCount(initial)

    return {count,increment,decrement,reset}
}

export default function Counter(){
    const {count,increment,decrement,reset}=useCounter(5)

    return(
        <>
            <h1>{count}</h1>
            <button onClick={increment}>increment</button>
            <button onClick={decrement}>decrement</button>
            <button onClick={reset}>reset</button>
        </>
    )
}