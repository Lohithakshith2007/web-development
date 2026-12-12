import { useReducer } from "react";

const initialState = {
  name: "Alex",
  age: 20,
  city: "Hyderabad",
};
function ReduceUser(state, action) {
  switch (action.type) {
    case "username_updated":
      return { ...state, name: action.payload || "alex" };
    case "incr_age":
      return { ...state, age: state.age + 1 };
    case "decr_age":
      return { ...state, age: state.age - 1 };
    case "usercity_updated":
      return { ...state, city: action.payload || "Hyderabad" };
    case "reset":
      return initialState;
    default:
      return state;
  }
}

export default function Counter() {
  const [user, dispatchUser] = useReducer(ReduceUser, initialState);

  return (
    <>
      <h1>{user.name}</h1>
      <h1>{user.age}</h1>
      <h1>{user.city}</h1>
      <input
        type="text"
        onChange={(e) =>
          dispatchUser({ type: "username_updated", payload: e.target.value })
        }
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
        onChange={(e) =>
          dispatchUser({ type: "usercity_updated", payload: e.target.value })
        }
        placeholder="change user's city"
      />
      <button onClick={() => dispatchUser({ type: "reset" })}>
        reset profile
      </button>
    </>
  );
}
