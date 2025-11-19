import { useNavigate } from "react-router";
import notFound from "../../assets/error.png";
import useTitle from "../../hooks/useTitle";

export default function NotFound() {
    const navigate = useNavigate();
    useTitle("Not Found");

    return (
        <div className="py-20 min-h-screen flex flex-col items-center justify-center px-4">
            <div className="mb-5">
                <img
                    src={notFound}
                    alt="404 Illustration"
                    className="w-80 "
                />
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold text-black mb-4">Oops, page not found!</h1>
            <button
                onClick={() => navigate("/")}
                className="inline-flex items-center gap-x-2.5 py-3 px-4 text-white rounded-sm bg-[linear-gradient(125.04deg,#632EE3_5.68%,#9F62F2_88.38%)] font-semibold text-base transition hover:opacity-70 mt-4 min-w-37.5 justify-center"
            >
                Back to Home
            </button>

        </div>
    );
}
