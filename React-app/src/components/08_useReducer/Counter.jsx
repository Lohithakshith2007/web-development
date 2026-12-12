import { useReducer } from "react";

function Reducer(state, action) {
    switch(action.type){
        case "increment": return state+1;
        case "decrement": return state-1;
        case "cust_incr": return state+action.payload;
        case "reset": return 0
        default: return state
    }
}

export default function Counter() {
  const [count, dispatchCount] = useReducer(Reducer, 0);

  return (
    <>
      <h1>{count}</h1>
      <button onClick={() => dispatchCount({ type: "increment" })}>
        increment
      </button>
      <button onClick={() => dispatchCount({ type: "decrement" })}>
        decrement
      </button>
      <button onClick={() => dispatchCount({ type: "cust_incr", payload: 5 })}>
        increment 5
      </button>
      <button onClick={() => dispatchCount({ type: "reset" })}>reset</button>
    </>
  );
}
