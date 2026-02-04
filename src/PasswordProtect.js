import React, { useState } from "react";
import { Container } from "react-bootstrap";

const PasswordProtect = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === process.env.REACT_APP_SITE_PASSWORD) {
      setIsAuthenticated(true);
    } else {
      alert("Incorrect password!");
    }
  };

  if (!isAuthenticated) {
    // ✅ Only password screen is visible (no header/footer)
    return (
      <section className="section PasswordProtect-section">
        <Container>
          <div className="PasswordProtect-block text-center">
            <img
              className="logo"
              src="https://images.ctfassets.net/3qbdlj6zedo1/dQAINzMxM91sUFsONjsZd/03e8e340cff1e897e9cad0e3d05c8223/EWS_Logo.png"
              alt="Elite Web Solutions logo"
            />
            <h1 className="mb-5 h2">🔒 Enter Password</h1>
            <form onSubmit={handleLogin}>
              <div className="form-group">
                <input
                  type="password"
                  className="form-control mt-4 mb-5"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter site password"
                  style={{ padding: "10px", marginRight: "10px" }}
                />
              </div>
              <button type="submit" className="button button-large">
                Unlock
              </button>
            </form>
          </div>
        </Container>
      </section>
    );
  }

  // ✅ Once unlocked, render children (including Header + Footer)
  return <>{children}</>;
};

export default PasswordProtect;
