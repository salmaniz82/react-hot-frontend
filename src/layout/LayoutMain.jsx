import { Outlet, Link } from "react-router";
import { AuthContext } from "../context/AuthContext.jsx";
import { useContext } from "react";

export default function LayoutMain() {
  const { auth, setAuth } = useContext(AuthContext);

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
            <Link to="/context">CONTEXT</Link>
          </li>
          <li>
            <Link to="/effect">useEffect</Link>
          </li>
          <li>
            <Link to="/test">TEST</Link>
          </li>
          <li>
            <Link to="/p2c">P2C</Link>
          </li>
          <li>
            <Link to="/optimax">OPTIMAX</Link>
          </li>
        </ul>
        <div className="header-right">
          {auth.isLoggedIn ? (
            <>
              hey {auth.user.username}, | <Link to="/logout">Logout</Link>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <span className="authLinksSeperator">|</span>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>THIS IS THE FOOTER OF THE APP</footer>
    </div>
  );
}
