import { useAuth } from "../../context/authContext";

function Login() {
  const { logout } = useAuth();

  return (
    <button className="w-full mt-2 bg-blue-600 text-white px-3 py-3 rounded-md font-semibold" onClick={logout}>
      Logout
    </button>
  );
}

export default Login;
