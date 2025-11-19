import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut } from "firebase/auth";
import { AuthContext } from "./authContext";
import { auth } from "../firebase/firebase.config";
import { useEffect, useState } from "react";


export default function AuthProvider({ children }) {
    const [user, setUser] = useState();
    const [loading, setLoading] = useState(true);


    const userRegister =(email, password)=>{
        return createUserWithEmailAndPassword(auth, email, password);
    }

    const userLogin = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password);
    }

    const googleProvider = new GoogleAuthProvider();
    const googleLogin = () => {
        return signInWithPopup(auth, googleProvider);
    }

    const logout = () => {
        return signOut(auth);
    }


    const resetPass = (email) => {
        return sendPasswordResetEmail(auth, email);
    }

    
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
            return () => unsubscribe();
        })
    }, [])

    const authInfo = {
        user,
        loading,
        userRegister,
        userLogin,
        googleLogin,
        logout,
        resetPass
    };
    return <AuthContext value={authInfo}>{children}</AuthContext>
}
