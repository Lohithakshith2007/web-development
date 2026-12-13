import { useState, useReducer } from "react";

const initialState = {
  name: "Alex",
  age: 20,
  city: "Hyderabad",
};
function ReduceUser(state, action) {
  switch (action.type) {
    case "username_updated":
      return { ...state, name: action.payload};
    case "incr_age":
      return { ...state, age: state.age + 1 };
    case "decr_age":
      return { ...state, age: state.age - 1 };
    case "usercity_updated":
      return { ...state, city: action.payload};
    case "reset":
      return initialState;
    default:
      return state;
  }
}

export default function Counter() {
  const [user, dispatchUser] = useReducer(ReduceUser, initialState);
  const [userName,setUserName]=useState(initialState.name)
  const [userCity,setUserCity]=useState(initialState.city)


  const Handleupdate=()=>{
    dispatchUser({ type: "username_updated", payload:userName })
    dispatchUser({ type: "usercity_updated", payload:userCity  })
  }

  return (
    <>
      <h1>{user.name}</h1>
      <h1>{user.age}</h1>
      <h1>{user.city}</h1>
      <input
        type="text"
        value={userName}
        onChange={(e) =>setUserName(e.target.value)}
        placeholder="change user's name"
      />
      <button onClick={() => dispatchUser({ type: "incr_age" })}>
        increment user age
      </button>
      <button onClick={() => dispatchUser({ type: "decr_age" })}>
        decrement user age
      </button>
      <input
        type="text"
        value={userCity}
        onChange={(e) =>setUserCity(e.target.value)}
        placeholder="change user's city"
      />
      <button onClick={() => dispatchUser({ type: "reset" })}>
        reset profile
      </button>
      <button onClick={Handleupdate} >update</button>
    </>
  );
}
