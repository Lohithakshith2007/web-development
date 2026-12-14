import { useEffect, useState } from "react";

function Usefetch(url) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch(url)
      .then((r) => r.json())
      .then((r) => setData(r))
      .catch((e) => setError(e))
      .finally(() => setLoading(false));
  }, [url]);

  return [data, error, loading];
}

export default function UserFetch() {
  const [userData, userError, userLoading] = Usefetch(
    "https://jsonplaceholder.typicode.com/users",
  );

  return (
    <>
      {userLoading && <h1> users loading </h1>}
      {userError && <h1> error</h1>}
      {userData && (
        <ul>
          {userData.map((u) => (
            <li key={u.id}>{u.name}</li>
          ))}
        </ul>
        )}
    </>
  );
}
