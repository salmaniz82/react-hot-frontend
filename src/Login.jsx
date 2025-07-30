import useAxiosPrivate from "./axios/axiosPrivate";
import useAuth from "./context/useAuth";
import { useNavigate } from "react-router";

export default function Login() {
  const { auth, setAuth } = useAuth();
  const axiosInstance = useAxiosPrivate();
  const navigate = useNavigate();

  async function handleLogin(formData) {
    const email = formData.get("email");
    const password = formData.get("password");

    const requestPayload = { email, password };

    try {
      const request = await axiosInstance.post("/auth/login", requestPayload);
      const response = request.data;
      const { accessToken, user } = response;

      setAuth((prevAuth) => ({
        isLoggedIn: true,
        accessToken: accessToken,
        user: user,
      }));

      localStorage.setItem("isLoggedIn", "true");

      /*
      navigate("/context");
      */
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div>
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
