import { Link, useNavigate } from "react-router";
import SocialLogin from "../../component/SocialLogin";
import useUser from "../../hooks/useUser";
import Swal from "sweetalert2";
import useTitle from "../../hooks/useTitle";
import { useState } from "react";


export default function Login() {
  useTitle("Login");
  const [email, setEmail] = useState('');
  const { user, userLogin } = useUser();
  const navigate = useNavigate();
  const handleLogin = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    userLogin(email, password).then(() => {
      Swal.fire({
        icon: "success",
        title: "Login successful",
        timer: 3000,
      })
      e.target.reset();
      navigate("/");
    }).catch(error => {
      Swal.fire({
        icon: "error",
        title: error.message,
        timer: 3000,
      })
    })

  }
  return (
    <div className="container">
      <form className="my-16" onSubmit={handleLogin}>
        <fieldset className="fieldset bg-white border-gray-200 rounded-xl shadow-lg w-full sm:max-w-md mx-auto border p-6">
          <h2 className="font-bold text-black text-2xl pb-4">Login</h2>

          <label className="label">Email</label>
          <input type="email" onChange={(e)=>setEmail(e.target.value)} name="email" className="input w-full" placeholder="Email" />

          <label className="label mt-2">Password</label>
          <input type="password" name="password" className="input w-full" placeholder="Password" />
          <p className="text-right underline font-medium text-[#632EE3]"><Link to="/forget-password" state={email}>Forgot Password</Link></p>

          <button disabled={user} type="submit" className="inline-flex justify-center items-center gap-x-2.5 py-2 px-5 text-white rounded-sm bg-[linear-gradient(125.04deg,#632EE3_5.68%,#9F62F2_88.38%)] font-semibold text-base transition hover:opacity-70 mt-3">Login</button>

          <hr className="my-2 opacity-20" />
          <SocialLogin></SocialLogin>

          <p className="mt-3 text-center text-sm">
            Don&apos;t have an account? <Link to="/register" className="underline font-medium text-[#632EE3]">Register</Link>
          </p>
        </fieldset>
      </form>
    </div>
  )
}
