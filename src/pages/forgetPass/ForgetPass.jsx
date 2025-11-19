import Swal from "sweetalert2";
import useUser from "../../hooks/useUser";
import { Link, useLocation } from "react-router";
import useTitle from "../../hooks/useTitle";


export default function ForgetPassword() {
    useTitle("Forgot Password");
    const { resetPass } = useUser();
    const {state} = useLocation();
    console.log(state);
    const handleReset = (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        resetPass(email).then(() => {
            window.location.href = "https://mail.google.com/mail/u/0/?tab=rm&ogbl";
        }).catch((error) => {
            Swal.fire({
                icon: "error",
                title: error.message,
                timer: 3000,
            })
        })
    };

    return (
        <div className="container">
            <div className="fieldset my-16 lg:my-23 bg-white border-gray-200 rounded-xl shadow-lg w-full sm:max-w-md mx-auto border p-6">
                <h2 className="font-bold text-black text-2xl">Reset Password</h2>
                <p className="text-base text-gray-600 mb-3">
                    Enter your email to reset your password.
                </p>

                <form onSubmit={handleReset} className="space-y-4">
                    <input
                        defaultValue={state}
                        type="email"
                        required
                        name="email"
                        placeholder="Email"
                        className="input"
                    />

                    <button
                        type="submit"
                        className="inline-flex w-full justify-center items-center gap-x-2.5 py-2 px-5 text-white rounded-sm bg-[linear-gradient(125.04deg,#632EE3_5.68%,#9F62F2_88.38%)] font-semibold text-base transition hover:opacity-70"
                    >
                        Reset Password
                    </button>
                    <Link
                        to="/login"
                        className="btn w-full"
                    >
                        Back to Login
                    </Link>
                </form>
            </div>
        </div>
    );
}
