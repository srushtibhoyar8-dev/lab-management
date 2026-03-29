import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const navigate = useNavigate();

  const ADMIN_EMAIL = "admin@labmanagment.com";
  const ADMIN_PASS = "lab@admin123";

  const handleLogin = () => {
    if (!email || !password) {
      setMsg("⚠️ Please fill all fields");
      return;
    }

    if (email === ADMIN_EMAIL && password === ADMIN_PASS) {
      localStorage.setItem("loginTime", Date.now());
      navigate("/dashboard");
    } else if (email !== ADMIN_EMAIL) {
      setMsg("❌ Email not found");
    } else {
      setMsg("❌ Invalid Password");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        <h2 style={{ marginBottom: "5px" }}>Welcome to MetaCore</h2>
        <p style={{ color: "#666", fontSize: "14px" }}>
          Please sign in to continue
        </p>

        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <button onClick={handleLogin} style={styles.button}>
          Sign In
        </button>

        {/* Message */}
        <p style={{ color: "red" }}>{msg}</p>

        {/* Admin Credentials */}
        <div style={styles.adminBox}>
          <p><b>Admin credentials:</b></p>
          <p>Email: admin@labmanagment.com</p>
          <p>Password: lab@admin123</p>
        </div>

      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "#eef2f7",
  },
  card: {
    background: "#fff",
    padding: "30px",
    borderRadius: "12px",
    width: "320px",
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  adminBox: {
    marginTop: "15px",
    fontSize: "12px",
    color: "#666",
  },
};

export default Login;