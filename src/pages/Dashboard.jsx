import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const loginTime = localStorage.getItem("loginTime");

    const now = Date.now();

    // 1 min time limit (change kar sakti hai)
    if (now - loginTime > 60000) {
      alert("⏰ Session Expired!");
      localStorage.removeItem("loginTime");
      navigate("/");
    }
  }, []);

  return (
    <div>
      <h1>Dashboard</h1>
      <button
        onClick={() => {
          localStorage.removeItem("loginTime");
          navigate("/");
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default Dashboard;