import useAuth from "./context/useAuth";

export default function Context() {
  const { auth } = useAuth();

  return (
    <>
      <h1>Context API</h1>

      {auth.isLoggedIn ? (
        <div>
          <div>hello user is logged In</div>

          <div>user {JSON.stringify(auth.user)}</div>

          <div>ID : {auth.user.id}</div>
          <div>Name : {auth.user.username}</div>
          <div>Email : {auth.user.email}</div>
        </div>
      ) : (
        <div style={{ color: "red" }}>
          USER IS NOT FOUND ON THE CONTEXT VALUE{" "}
        </div>
      )}

      <p>purpose this page is to demonstrate the usage of context API</p>
    </>
  );
}
