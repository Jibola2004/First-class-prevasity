import { useAuth } from "../../context/authContext";

function Login() {
  const { login } = useAuth();

  return (
    <button className="bg-blue-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-200" onClick={login}>
      Login
    </button>
  );
}

export default Login;
