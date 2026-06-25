import { Link } from "react-router-dom";
function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2>MyApp</h2>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/about" style={styles.link}>About</Link>
        <Link to="/contact" style={styles.link}>Contact</Link>
      </div>
    </nav>
  );
}
const styles = {
    nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 20px",
    background: "#9003a6",
    color: "white",
    alignItems: "center"
  },
  links: {
    display: "flex",
    gap: "15px"
  },
  link: {
    color: "white",
    textDecoration: "none"
  }
};
export default Navbar;