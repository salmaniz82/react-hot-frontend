import useAuth from "./context/useAuth";

export default function Profile() {
  const { auth } = useAuth();

  return (
    <>
      <h1>Profile Using : Context API</h1>
      <div>
        <div>hello user is logged In</div>
        <div>user {JSON.stringify(auth.user)}</div>
        <div>ID : {auth.user.id}</div>
        <div>Name : {auth.user.username}</div>
        <div>Email : {auth.user.email}</div>
      </div>
    </>
  );
}
