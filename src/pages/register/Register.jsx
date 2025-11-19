import { Link } from "react-router";
import SocialLogin from "../../component/SocialLogin";
import useUser from "../../hooks/useUser";
import { updateProfile } from "firebase/auth";
import { auth } from "../../firebase/firebase.config";
import Swal from "sweetalert2";
import useTitle from "../../hooks/useTitle";

export default function Register() {
  useTitle("Register");
  const { user, userRegister } = useUser();

  const handleRegister = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const photo = e.target.photo.value;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
    if (!passwordRegex.test(password)) {
      Swal.fire({
        icon: "error",
        title: "Invalid Password type",
        text: "Password must contain at least one uppercase, one lowercase, and be 6 characters long.",
        confirmButtonColor: "#000",
      });
      return;
    }

    userRegister(email, password)
      .then(() => {
        updateProfile(auth.currentUser, { displayName: name, photoURL: photo })
          .then(() => {
            Swal.fire({
              icon: "success",
              title: `${name} has been registered successfully!`,
              timer: 2000,
              showConfirmButton: false,
            });
            e.target.reset();
          })
          .catch((error) => {
            Swal.fire({
              icon: "error",
              title: error.message,
            });
          });
      })
      .catch((error) => {
        Swal.fire({
          icon: "error",
          title: error.message,
        });
      });
  };

  return (
    <div className="container">
      <form className="my-16" onSubmit={handleRegister}>
        <fieldset className="fieldset bg-white border-gray-200 rounded-xl shadow-lg w-full sm:max-w-md mx-auto border p-6">
          <h2 className="font-bold text-black text-2xl pb-4">Register</h2>

          <label className="label">Name</label>
          <input
            type="text"
            name="name"
            className="input"
            placeholder="Name"
            required
          />

          <label className="label mt-2">Email</label>
          <input
            type="email"
            name="email"
            className="input"
            placeholder="Email"
            required
          />

          <label className="label mt-2">Password</label>
          <input
            type="password"
            name="password"
            className="input"
            placeholder="Password"
            required
          />

          <label className="label mt-2">Photo URL</label>
          <input
            type="url"
            name="photo"
            className="input"
            placeholder="Photo URL"
          />

          <button
            disabled={user}
            type="submit"
            className="inline-flex justify-center items-center gap-x-2.5 py-2 px-5 text-white rounded-sm bg-[linear-gradient(125.04deg,#632EE3_5.68%,#9F62F2_88.38%)] font-semibold text-base transition hover:opacity-70 mt-3"
          >
            Register
          </button>

          <hr className="my-2 opacity-20" />
          <SocialLogin />

          <p className="mt-3 text-center text-sm">
            Already have an account? <Link to="/login" className="underline font-medium text-[#632EE3]">Login</Link>
          </p>
        </fieldset>
      </form>
    </div>
  );
}
