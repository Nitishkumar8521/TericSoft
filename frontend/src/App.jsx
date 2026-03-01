import { useEffect, useState } from "react";
import "./App.css";

function App() {
  // State to store API data
  const [users, setUsers] = useState([]);

  // State for loading
  const [loading, setLoading] = useState(true);

  // State for error
  const [error, setError] = useState(null);

  // Fetch data when component mounts
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        return response.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Loading state
  if (loading) {
    return <h2 className="status">Loading users...</h2>;
  }

  // Error state
  if (error) {
    return <h2 className="status error">Error: {error}</h2>;
  }

  return (
    <div className="container">
      <h1>User List</h1>

      <div className="grid">
        {users.map((user) => (
          <div key={user.id} className="card">
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <p>{user.address.city}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;