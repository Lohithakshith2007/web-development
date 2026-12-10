import { use, useContext } from "react";
import { UserContext } from "./ComponentA.jsx";

export default function ComponentD() {
  const User = useContext(UserContext);

  return(
    <div className="box">
        <h1>ComponentD</h1>
        <h2>bye {User}</h2>
    </div>
  );
}
