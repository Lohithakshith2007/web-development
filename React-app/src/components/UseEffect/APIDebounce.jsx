import { useState,useEffect } from "react";

export default function APIdebounce(){
    const [query,setquery]=useState("")
    const [userdata,setuserdata]=useState()

    async function FetchUsers() {
        const res=await fetch(`https://jsonplaceholder.typicode.com/users?username=${query}`)
        const data=await res.json()

        console.log(data)

        setuserdata(data[0])
    }

    useEffect(()=>{
        if(!query) return setuserdata(null)
        const id = setTimeout(FetchUsers, 500);

        return ()=> clearTimeout(id)
        
    },[query])
    
    return(
        <>
            <input type="text" value={query} onChange={e=>setquery(e.target.value)}/>
            <h4>{userdata?.name}</h4>
            <h4>{userdata?.email}</h4>
            <h4>{userdata?.phone}</h4>
        </>
    )
}