import { Outlet, Link } from "react-router";
import { AuthContext } from "../context/AuthContext.jsx";
import { useContext } from "react";

import { ToastContainer } from "react-toastify";
import { usePermissions } from "../hooks/usePermissions.js";

export default function LayoutMain() {
  const { auth, setAuth } = useContext(AuthContext);

  const { isRole } = usePermissions();

  console.log(auth);

  return (
    <div className="layoutWRapper">
      <header>
        <div id="main-logo">REACT:HOT</div>
        <ul className="main-navigation">
          <li>
            <Link to="/">HOME</Link>
          </li>
          <li>
            <Link to="/todo">TODO</Link>
          </li>

          <li>
            <Link to="/dice-game">DICE GAME</Link>
          </li>

          <li>
            <Link to="/dnd-native">DND NATIVE</Link>
          </li>

          <li>
            <Link to="/redux-todos">REDUX TODO</Link>
          </li>

          <li>
            <Link to="/optimize">Optimization</Link>
          </li>

          {isRole("admin") && (
            <li>
              <Link to="/dashboard">Dashboard</Link>
            </li>
          )}

          <li></li>
        </ul>
        <div className="header-right">
          {auth.isLoggedIn ? (
            <>
              hey {auth.user.username}, | <Link to="/logout">Logout</Link>
              <Link to="/profile"> Profile </Link>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <span className="authLinksSeperator">| </span>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </header>

      <main>
        <Outlet />
        <ToastContainer position="top-right" />
      </main>

      <footer>THIS IS THE FOOTER OF THE APP</footer>
    </div>
  );
}
