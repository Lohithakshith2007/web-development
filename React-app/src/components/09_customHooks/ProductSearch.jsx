import { useEffect, useState } from "react";

function useDebounce(search, delay = 500) {
  const [value, setValue] = useState(null);

  useEffect(() => {
    const tid = setTimeout(() => {
      setValue(search);
    }, delay);
    return () => clearTimeout(tid);
  }, [search]);

  return [value];
}

function useFetch(url) {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!url) return;
    setLoading(true);
    fetch(url)
      .then((r) => r.json())
      .then((r) => setData(r))
      .catch((e) => setError(e))
      .finally(() => setLoading(false));
  }, [url]);

  return { data, error, loading };
}

function useLocalStorage(key) {
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

export default function () {
  const [userSearch, setuserSearch] = useState("");
  const [query] = useDebounce(userSearch);
  const { data, error, loading } = useFetch(
    `https://dummyjson.com/products/search?q=${query}`,
  );
  const products = data?.products || [];
  const [favorites, setFavorites] = useLocalStorage("favorites");

  function toggleFavorite(title) {
    if (favorites.includes(title)) {
      setFavorites(favorites.filter((item) => item !== title));
    } else {
      setFavorites([...favorites, title]);
    }
  }

  return (
    <>
      <input
        type="text"
        value={userSearch}
        onChange={(e) => setuserSearch(e.target.value)}
      />
      {error && <p>error</p>}
      {loading && <p>loading</p>}
      {data ? (
        <ul>
          {products.map((u) => (
            <div key={u.id}>
              <li>{u.title}</li>
              <button onClick={() => toggleFavorite(u.title)}>
                {favorites.includes(u.title) ? "Unfav" : "Fav"}
              </button>
            </div>
          ))}
        </ul>
      ) : (
        <h1>search for something</h1>
      )}

      <h2>Favorites</h2>
      {favorites.length === 0 ? (
        <p>No favs yet</p>
      ) : (
        <ul>
          {favorites.map((item, idx) => (
            <li key={`${item}-${idx}`}>{item}</li>
          ))}
        </ul>
      )}
    </>
  );
}
