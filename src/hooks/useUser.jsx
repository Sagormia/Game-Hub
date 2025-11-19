import { useContext } from "react"
import { AuthContext } from "../context/authContext"

export default function useUser() {
    const userInfo = useContext(AuthContext)
  return userInfo;
}
