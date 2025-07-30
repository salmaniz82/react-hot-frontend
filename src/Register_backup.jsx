import { useEffect, useState, useRef } from "react";
import { extractFormFields } from "./utils.js";
import useAxiosPrivate from "./axios/axiosPrivate.js";

import axios from "axios";

const Register = () => {
  const [isLoading, setIsloading] = useState(false);

  const [inputEmail, setInputEmail] = useState("");
  const [inputPassword, setInputPassword] = useState();
  const [inputConfirmPassword, setInputConfirmPassowrd] = useState();

  const [isEmailUnique, setIsEmailUnique] = useState(true);

  let mismatchedPassword = false;

  if (inputConfirmPassword != inputPassword) {
    if (inputConfirmPassword != undefined) {
      mismatchedPassword = true;
    }
  }

  /*
  useEffect(() => {
    
  }, [inputPassword, inputConfirmPassword]);
  */

  const axiosInstance = useAxiosPrivate();

  const handleRegister = async (formData) => {
    console.log("responding from register handlers");
    const formFields = ["username", "email", "password", "confirm_password"];
    let formPayload = extractFormFields(formData, formFields);
    let { password, confirm_password } = formPayload;
    if (password != confirm_password) {
      console.log("confirm password mismathed!");
    }
    console.log("requestpayload", formPayload);
  };

  const handleUniqueEmailCheck = async (e) => {
    console.log("email ref before check", isEmailUnique.current);

    const email = e.target.value;

    if (email == undefined || email == null || email == "") return;

    try {
      const requestPayload = { email: email };
      const request = await axiosInstance.post(
        "/users/emailexists",
        requestPayload
      );
      const response = request.data;

      if (response.result == 1) {
        setIsEmailUnique(false);
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const status = error.response?.status;
        const message = error.response?.data?.message;
        const result = error.response?.data?.result;

        console.log("Error status:", status);
        console.log("Message from server:", message);
        console.log("Email Check Result:", result);

        if (result == 0) {
          console.log("mark attempt");
          setIsEmailUnique(true);
        }
      } else {
        console.error("Unexpected error:", error);
      }
    }
  };

  return (
    <div className="sm-form">
      <form action={handleRegister}>
        <div className="dfx-fields">
          <label htmlFor="username">Username</label>
          <div>
            <input
              type="text"
              id="username"
              name="username"
              placeholder="Enter Username"
            />
            <span className="error-labels">user already exists</span>
          </div>
        </div>

        <div className="dfx-fields">
          <label htmlFor="email">Email :</label>
          <div>
            <input
              type="email"
              id="email"
              name="email"
              value={inputEmail}
              onChange={(e) => setInputEmail(e.target.value)}
              placeholder="Enter Email"
              onBlur={(e) => handleUniqueEmailCheck(e)}
            />

            {!isEmailUnique && inputEmail != "" && (
              <span className="error-labels">Email Already Exist</span>
            )}
          </div>
        </div>

        <div className="dfx-fields">
          <label htmlFor="password">Password : {inputPassword}</label>

          <div>
            <input
              type="text"
              id="password"
              name="password"
              value={inputPassword}
              onChange={(e) => setInputPassword(e.target.value)}
              placeholder="Enter Password"
            />

            <span className="error-labels">some error here</span>
          </div>
        </div>

        <div className="dfx-fields">
          <label htmlFor="confirm_password">
            Confirm Password : {inputConfirmPassword}
          </label>

          <div>
            <input
              type="password"
              id="confirm_passowrd"
              name="confirm_password"
              value={inputConfirmPassword}
              onChange={(e) => setInputConfirmPassowrd(e.target.value)}
              placeholder="Confirm Password"
            />

            {mismatchedPassword && (
              <span className="error-labels">
                Password Mismatched please check
              </span>
            )}
          </div>
        </div>

        <button type="submit" className="authButton" disabled={isLoading}>
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;
