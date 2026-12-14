import { useEffect, useState } from "react";

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  function Reset(){
    setValue(initialValue)
  }

  return [value, setValue,Reset];
}

export default function UserPref(){
const [theme, setTheme,Reset] = useLocalStorage("name", "guest");
return(
        <>
        <h1>hello, {theme}</h1>
        <input type="text" value={theme} onChange={(e)=>setTheme(e.target.value)} />
        <button onClick={Reset}>Reset</button>
        </>
    )
}