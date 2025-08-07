import useAxiosPrivate from "./axios/axiosPrivate";

import { useNavigate } from "react-router";
import useAuth from "./hooks/useAuth.js";
import useAccessTokenRef from "./axios/accessTokenRef.js";

export default function Login() {
  const { auth, setAuth } = useAuth();
  const axiosInstance = useAxiosPrivate();
  const navigate = useNavigate();

  const accessTokenRef = useAccessTokenRef();

  async function handleLogin(formData) {
    const email = formData.get("email");
    const password = formData.get("password");

    const requestPayload = { email, password };

    try {
      const request = await axiosInstance.post("/auth/login", requestPayload);
      const response = request.data;
      const { accessToken, user } = response;

      accessTokenRef.current = accessToken;

      setAuth((prevAuth) => ({
        isLoggedIn: true,
        accessToken: accessToken,
        user: user,
      }));

      localStorage.setItem("isLoggedIn", "true");

      navigate("/todo");
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div>
      <h1>Login</h1>
      <form action={handleLogin} className="sm-form">
        <div className="dfx-fields">
          <label htmlFor="email">Email</label>
          <input
            type="text"
            name="email"
            id="email"
            placeholder="Enter User Name"
          />
        </div>

        <div className="dfx-fields">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            name="password"
            id="password"
            placeholder="Enter Password"
          />
        </div>

        <div>
          <button type="submit" className="authButton">
            LOGIN
          </button>
        </div>
      </form>
    </div>
  );
}
