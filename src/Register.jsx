import { useState } from "react";
import axios from "axios";
import useAxiosPrivate from "./axios/axiosPrivate.js";

/*
supa base path
*/

const Register = () => {
  const axiosInstance = useAxiosPrivate();

  let defaultFormData = {
    username: "",
    email: "",
    password: "",
    confirm_password: "",
  };

  const [formInputData, setInputFormData] = useState(() => defaultFormData);

  const [errors, setErrors] = useState({});
  const [isSubmitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState(false);

  const handleChange = (e) => {
    setSuccessMessage(false);
    const { name, value } = e.target;

    setInputFormData((prevData) => ({
      ...prevData,
      [name]: value.trim(),
    }));
  };

  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const checkUsernameExists = async (username) => {
    const requestPayload = { username: username };

    console.log("checkuser request payload", requestPayload);

    try {
      const res = await axiosInstance.post(
        "/users/usernameexists",
        requestPayload
      );
      const data = res.data;
      return data.result == 1 ? true : false;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return error.response?.data?.result == 0 ? false : true;
      }
    }
  };

  const checkEmailExists = async (email) => {
    const requestPayload = { email: email };

    try {
      const res = await axiosInstance.post(
        "/users/emailexists",
        requestPayload
      );
      return res?.data?.result == 1 ? true : false;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return error.response?.data?.result == 0 ? false : true;
      }
    }
  };

  const validateFields = () => {
    const { username, email, password, confirm_password } = formInputData;

    const newErrors = {};

    /* required validation */
    if (username == "") newErrors.username = "Username is required!";
    if (email == "") newErrors.email = "Email is required!";
    if (password == "") newErrors.password = "Password is required!";
    if (confirm_password == "")
      newErrors.confirm_password = "Confirm password is required!";

    /* format validation */
    if (email != "" && !isValidEmail(email))
      newErrors.email = "Provided Email is invalid";
    if (confirm_password != "" && password != confirm_password) {
      newErrors.confirm_password = "Confirm password mismatched!";
    }

    return newErrors;
  };

  const sendRegistrationPayload = async () => {
    const { confirm_password, ...requestPayload } = formInputData;
    try {
      return await axiosInstance.post("/users", requestPayload);
    } catch (error) {
      return error;
    }
  };

  const handleRegister = async (formData) => {
    const validationErrors = validateFields();

    console.log("validationErrors", validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    } else {
      setErrors({});
    }

    /* everything seems good now continue with the submission */
    console.log("Proceed to submission");

    setSubmitting(true);

    const userNameExists = await checkUsernameExists(formInputData.username);
    if (userNameExists) {
      setErrors({ username: "Usernmae already in use" });
      setSubmitting(false);
      return;
    }

    const emailExists = await checkEmailExists(formInputData.email);

    if (emailExists) {
      setErrors({ email: "Email already exists" });
      setSubmitting(false);
      return;
    }

    try {
      console.log("attempt registration!");
      const registraionSubmission = await sendRegistrationPayload();
      console.log("registraionSubmission?.data", registraionSubmission?.data);
      const successMessage = registraionSubmission?.data?.message;
      setSuccessMessage(successMessage);
      setInputFormData(defaultFormData);
    } catch (error) {
      console.log("final submission error", error.message);
      setSubmitting(false);
      setSuccessMessage(false);
    }
  };

  return (
    <div className="sm-form">
      <form action={handleRegister} noValidate>
        <div className="dfx-fields">
          <label htmlFor="username">Username :</label>
          <div>
            <input
              type="text"
              id="username"
              name="username"
              placeholder="Enter Username"
              onChange={(e) => handleChange(e)}
              value={formInputData.username}
            />
            {errors.username && (
              <span className="error-labels">{errors.username}</span>
            )}
          </div>
        </div>

        <div className="dfx-fields">
          <label htmlFor="email">Email :</label>
          <div>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter Email"
              onChange={(e) => handleChange(e)}
              value={formInputData.email}
            />
            {errors.email && (
              <span className="error-labels">{errors.email}</span>
            )}
          </div>
        </div>

        <div className="dfx-fields">
          <label htmlFor="password">Password :</label>

          <div>
            <input
              type="text"
              id="password"
              name="password"
              placeholder="Enter Password"
              onChange={(e) => handleChange(e)}
              value={formInputData.password}
            />
            {errors.password && (
              <span className="error-labels">{errors.password}</span>
            )}
          </div>
        </div>

        <div className="dfx-fields">
          <label htmlFor="confirm_password">Confirm Password :</label>

          <div>
            <input
              type="password"
              id="confirm_passowrd"
              name="confirm_password"
              placeholder="Confirm Password"
              onChange={(e) => handleChange(e)}
              value={formInputData.confirm_password}
            />

            {errors.confirm_password && (
              <span className="error-labels">{errors.confirm_password}</span>
            )}
          </div>
        </div>

        <button type="submit" className="authButton" disabled={isSubmitting}>
          Register
        </button>

        <div
          style={{
            paddingTop: "20px",
            color: "green",
          }}
        >
          {successMessage && <div>{successMessage}</div>}
        </div>
      </form>
    </div>
  );
};

export default Register;
