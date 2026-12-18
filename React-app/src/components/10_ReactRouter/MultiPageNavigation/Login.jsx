import { useNavigate } from "react-router";

export default function Login() {
  const navigate = useNavigate();

  return (
    <>
      <h1>this is Login page</h1>
      <button onClick={()=>navigate("/dashboard")}>login</button>
    </>
  );
}
