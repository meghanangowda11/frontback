import { useState } from "react";
import { api } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      const endpoint = isLogin ? "/auth/login" : "/auth/register";

      const res = await api.post(endpoint, {
        email,
        password
      });

      console.log("API RESPONSE:", res.data);

      if (isLogin) {
        if (res.data?.token) {
          localStorage.setItem("token", res.data.token);

          alert("Login successful ✅");

          // ✅ redirect to home
          navigate("/", { replace: true });

        } else {
          alert("Login failed: No token received");
        }
      } else {
        alert(res.data.message || "Signup successful ✅");
        setIsLogin(true);
      }

    } catch (err) {
      console.error(err);

      alert(
        err.response?.data?.message ||
        err.response?.data ||
        "Server error ❌"
      );
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        <h2 style={styles.title}>
          {isLogin ? "Welcome Back 👋" : "Create Account 🚀"}
        </h2>

        <input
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

        <button onClick={handleSubmit} style={styles.button}>
          {isLogin ? "Login" : "Signup"}
        </button>

        <p style={styles.switch}>
          {isLogin ? "New here?" : "Already have an account?"}
          <span onClick={() => setIsLogin(!isLogin)} style={styles.link}>
            {isLogin ? " Signup" : " Login"}
          </span>
        </p>

      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #0f172a, #4338ca)"
  },

  card: {
    width: "350px",
    padding: "30px",
    borderRadius: "16px",
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(12px)",
    textAlign: "center",
    color: "#fff"
  },

  title: {
    marginBottom: "20px"
  },

  input: {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    borderRadius: "8px",
    border: "none"
  },

  button: {
    width: "100%",
    padding: "12px",
    marginTop: "10px",
    borderRadius: "8px",
    border: "none",
    background: "linear-gradient(135deg, #a855f7, #3b82f6)",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer"
  },

  switch: {
    marginTop: "15px",
    fontSize: "0.9rem"
  },

  link: {
    color: "#a855f7",
    cursor: "pointer",
    marginLeft: "5px"
  }
};