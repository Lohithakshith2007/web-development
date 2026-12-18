import { Route,Routes,useParams } from "react-router";

function Comp(){
    const {id}=useParams();
    return(
        <h1>application id: {id}</h1>
    )
}

export default function Application(){
   return(<Routes>
    <Route path="/application/:id" element={<Comp />} />
   </Routes> )
}