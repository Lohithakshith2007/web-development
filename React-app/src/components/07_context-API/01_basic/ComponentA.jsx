import { useState,createContext } from "react";
import ComponentB  from "./ComponentB.jsx";

export const UserContext=createContext();

export default function ComponentA(){
    const [User,setUser]=useState("lohith")

    return(
        <div className="box">
            <h1>ComponentA</h1>
            <UserContext.Provider value={User}>
                <ComponentB/>
            </UserContext.Provider>
        </div>
    )


}