import { useState, useEffect } from "react";
import axios from "axios";

const API = process.env.REACT_APP_API_URL;

function App() {
  const [token, setToken] = useState("");
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const register = async () => {
    await axios.post(`${API}/auth/register`, {
      name: "test",
      email: "test@test.com",
      password: "123456"
    });
    alert("Registered");
  };

  const login = async () => {
    const res = await axios.post(`${API}/auth/login`, {
      email: "test@test.com",
      password: "123456"
    });
    setToken(res.data.token);
  };

  const getTasks = async () => {
    const res = await axios.get(`${API}/tasks`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setTasks(res.data);
  };

  const addTask = async () => {
    await axios.post(
      `${API}/tasks`,
      { title },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    getTasks();
  };

  useEffect(() => {
    if (token) getTasks();
  }, [token]);

  return (
    <div style={{ padding: 20 }}>
      <h2>Auth</h2>
      <button onClick={register}>Register</button>
      <button onClick={login}>Login</button>

      <h2>Tasks</h2>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={addTask}>Add</button>

      <ul>
        {tasks.map((t) => (
          <li key={t._id}>{t.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;