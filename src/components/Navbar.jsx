import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      
      {/* LEFT */}
      <div style={styles.logo}>
        🚀 StartScorer
      </div>

      {/* RIGHT */}
      <div style={styles.right}>
        <Link to="/funders" style={styles.funderBtn}>
          Funders
        </Link>

        <Link to="/auth" style={styles.loginBtn}>
          Login
        </Link>
      </div>

    </nav>
  );
}

const styles = {
  nav: {
    position: "fixed",
    top: 0,
    width: "100%",
    padding: "16px 40px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "rgba(15, 23, 42, 0.7)",
    backdropFilter: "blur(10px)",
    zIndex: 1000
  },

  logo: {
    fontSize: "1.6rem",
    fontWeight: "700",
    color: "#fff"
  },

  right: {
    display: "flex",
    gap: "12px"
  },

  funderBtn: {
    padding: "8px 18px",
    borderRadius: "8px",
    background: "rgba(255,255,255,0.1)",
    color: "#fff",
    textDecoration: "none",
    fontWeight: "500"
  },

  loginBtn: {
    padding: "8px 20px",
    borderRadius: "8px",
    background: "linear-gradient(135deg, #a855f7, #3b82f6)",
    color: "#fff",
    textDecoration: "none",
    fontWeight: "600"
  }
};

export default Navbar;