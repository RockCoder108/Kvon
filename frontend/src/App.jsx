import { useState, useEffect } from "react";
import axios from "axios";

const API = "http://localhost:8000/api";

export default function App() {
  const [view, setView] = useState("login");
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const register = async () => {
    try {
      await axios.post(`${API}/auth/register`, form);
      alert("✅ Registered Successfully!");
      setView("login");
    } catch (err) {
      alert(err.response?.data?.message || "❌ Error registering");
    }
  };

  const login = async () => {
    try {
      const res = await axios.post(`${API}/auth/login`, {
        email: form.email,
        password: form.password,
      });
      localStorage.setItem("token", res.data.token);
      setToken(res.data.token);
      alert("✅ Login Successful!");
      setView("products");
    } catch (err) {
      alert(err.response?.data?.message || "❌ Error logging in");
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${API}/products`);
      setProducts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (view === "products") fetchProducts();
  }, [view]);

  const containerStyle = {
    fontFamily: "Arial, sans-serif",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
    backgroundColor: "#f9f9f9",
  };

  const cardStyle = {
    backgroundColor: "#fff",
    padding: "30px 40px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
    width: "320px",
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    margin: "8px 0",
    borderRadius: "6px",
    border: "1px solid #ccc",
  };

  const buttonStyle = {
    backgroundColor: "#007BFF",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "6px",
    cursor: "pointer",
    width: "100%",
    marginTop: "10px",
  };

  const linkButton = {
    background: "none",
    color: "#007BFF",
    border: "none",
    cursor: "pointer",
    textDecoration: "underline",
  };

  if (view === "register")
    return (
      <div style={containerStyle}>
        <div style={cardStyle}>
          <h2>📝 Register</h2>
          <input
            name="name"
            placeholder="Full Name"
            style={inputStyle}
            onChange={handleChange}
          />
          <input
            name="email"
            placeholder="Email"
            style={inputStyle}
            onChange={handleChange}
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            style={inputStyle}
            onChange={handleChange}
          />
          <button style={buttonStyle} onClick={register}>
            Register
          </button>
          <p style={{ marginTop: "10px" }}>
            Already have an account?{" "}
            <button style={linkButton} onClick={() => setView("login")}>
              Login
            </button>
          </p>
        </div>
      </div>
    );

  if (view === "login")
    return (
      <div style={containerStyle}>
        <div style={cardStyle}>
          <h2>🔐 Login</h2>
          <input
            name="email"
            placeholder="Email"
            style={inputStyle}
            onChange={handleChange}
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            style={inputStyle}
            onChange={handleChange}
          />
          <button style={buttonStyle} onClick={login}>
            Login
          </button>
          <p style={{ marginTop: "10px" }}>
            Don’t have an account?{" "}
            <button style={linkButton} onClick={() => setView("register")}>
              Register
            </button>
          </p>
        </div>
      </div>
    );

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2>🛍️ All Products</h2>
        <button
          style={{
            ...buttonStyle,
            backgroundColor: "#dc3545",
            marginBottom: "15px",
          }}
          onClick={() => {
            localStorage.removeItem("token");
            setView("login");
          }}
        >
          Logout
        </button>
        {products.length > 0 ? (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {products.map((p) => (
              <li
                key={p._id}
                style={{
                  background: "#f4f4f4",
                  margin: "8px 0",
                  padding: "10px",
                  borderRadius: "8px",
                }}
              >
                <strong>{p.name}</strong> — ₹{p.price}
              </li>
            ))}
          </ul>
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </div>
  );
}
