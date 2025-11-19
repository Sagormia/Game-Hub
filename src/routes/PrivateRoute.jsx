import { Navigate } from "react-router";
import useUser from "../hooks/useUser";


export default function PrivateRoute({ children }) {
    const { user, loading } = useUser();
    if (loading) {
        return <div className="py-10 flex justify-center"><span className="loading loading-bars loading-md"></span></div>
    }
    if (!user) {
        return <Navigate to={'/login'}></Navigate>
    }
    return children;
}
