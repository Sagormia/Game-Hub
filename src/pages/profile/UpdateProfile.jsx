import { useNavigate } from "react-router";
import { updateProfile } from "firebase/auth";
import { auth } from "../../firebase/firebase.config";
import Swal from "sweetalert2";
import useUser from "../../hooks/useUser";
import useTitle from "../../hooks/useTitle";

export default function UpdateProfile() {
  useTitle("Update Profile");
  const { user } = useUser();
  const navigate = useNavigate();

  const handleUpdate = async (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const photoURL = e.target.photo.value;

    try {
      await updateProfile(auth.currentUser, {
        displayName: name,
        photoURL: photoURL,
      });

      Swal.fire({
        icon: "success",
        title: "Profile updated successfully!",
        timer: 2000,
        showConfirmButton: false,
      });

      navigate("/profile");
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: error.message,
      });
    }
  };

  return (
    <div className="container py-16 sm:py-20">
      <div className="fieldset bg-white border-gray-200 rounded-xl shadow-lg w-full sm:max-w-md mx-auto border p-6">
        <h2 className="text-2xl font-bold text-black mb-3">Update Profile</h2>

        <form onSubmit={handleUpdate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              type="text"
              name="name"
              defaultValue={user?.displayName || ""}
              className="input"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Photo URL</label>
            <input
              type="url"
              name="photo"
              defaultValue={user?.photoURL || ""}
              className="input"
            />
          </div>

          <button
            type="submit"
            className="inline-flex justify-center items-center gap-x-2.5 py-2 px-5 text-white rounded-sm bg-[linear-gradient(125.04deg,#632EE3_5.68%,#9F62F2_88.38%)] w-full font-semibold text-base transition hover:opacity-70 mt-1"
          >
            Update Information
          </button>
        </form>
      </div>
    </div>
  );
}
