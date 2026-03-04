import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [dogs, setDogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://dog.ceo/api/breeds/image/random/6")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch dogs");
        }
        return res.json();
      })
      .then((data) => {
        setDogs(data.message);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="status">Loading dogs...</p>;
  if (error) return <p className="status error">{error}</p>;

  return (
    <div className="container">
      <h1>Random Dogs</h1>

      <div className="grid">
        {dogs.map((dog, index) => (
          <div className="card" key={index}>
            <img src={dog} alt="dog" style={{width:"100%", borderRadius:"8px"}} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;