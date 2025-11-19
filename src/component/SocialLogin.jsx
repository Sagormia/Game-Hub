import { useNavigate } from "react-router";
import useUser from "../hooks/useUser";
import Swal from "sweetalert2";
import google from "../assets/google.png"



export default function SocialLogin() {
    const { user, googleLogin } = useUser();
    const navigate = useNavigate();
    const googleLoginBtn = () => {
        googleLogin().then(() => {
            Swal.fire({
                icon: "success",
                title: "Login successful",
                timer: 3000,
            })
            navigate("/")
        }).catch(error => {
            Swal.fire({
                icon: "error",
                title: error.message,
                timer: 3000,
            })
        })
        
    };
    return (
        <div>
            <button disabled={user} type="button" className="btn w-full" onClick={googleLoginBtn}>
                <img src={google} className="w-5" alt="" />
                 Login with Google
            </button>
        </div>
    )
}
