import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:8000/api/v1/health")
      .then((res) => res.json())
      .then((data) => setMessage(data.status))
      .catch(() => setMessage("API connection failed"));
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Syngenta React App</h1>
      <p>Backend status: {message}</p>
    </div>
  );
}

export default App;
