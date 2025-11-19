import { useNavigate } from "react-router";
import useUser from "../../hooks/useUser";
import useTitle from "../../hooks/useTitle";

export default function Profile() {
  useTitle("Profile");
  const { user } = useUser();
  const navigate = useNavigate();

  return (
    <div className="container py-16 sm:py-21">
      <div className="fieldset bg-white border-gray-200 rounded-xl shadow-lg w-full sm:max-w-md mx-auto border py-8 px-6 text-center">
        <img
          src={user?.photoURL || "https://i.ibb.co/7Wym5QG/default-avatar.png"}
          alt="Profile"
          className="w-24 h-24 mx-auto rounded-full border mb-4"
        />
        <h2 className="text-xl text-black font-semibold">{user?.displayName || "Anonymous"}</h2>
        <p className="text-sm">{user?.email}</p>
        <div>
          <button
            onClick={() => navigate("/update-profile")}
            className="inline-flex justify-center items-center gap-x-2.5 py-2 px-5 text-white rounded-sm bg-[linear-gradient(125.04deg,#632EE3_5.68%,#9F62F2_88.38%)] font-semibold text-base transition hover:opacity-70 mt-3"
          >
            Update Information
          </button>
        </div>
      </div>
    </div>
  );
}
