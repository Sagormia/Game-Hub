import { Link, NavLink } from "react-router";
import useUser from "../hooks/useUser";
import footerLogo from "../assets/logo.png"
import {useState} from 'react';

export default function Header() {
    const {user, logout, loading} = useUser();
    const [menu, setMenu] = useState(false);
    return (
        <>
            <header className="bg-white sticky top-0 z-50 border-b border-[#E9E9E9]">
                <div className="mx-auto container px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 items-center justify-between">
                        <div className="md:flex md:items-center md:gap-12">
                            <Link to="/" className="flex items-center gap-2.5">
                                <img src={footerLogo} className='w-10' alt="" />
                                <span className="text-black hidden sm:block font-bold text-xl">GameHub</span>
                            </Link>
                        </div>

                        <div className="flex items-center gap-4">
                            <nav aria-label="Global" className="">
                                <ul className={`hidden ${menu && 'menu-open'} -left-full lg:left-auto lg:flex items-center gap-7 lg:text-base font-medium lg:pr-5`}>
                                    <li>
                                        <NavLink className="text-black transition hover:text-[#632EE3]" to="/">Home</NavLink>
                                    </li>

                                    <li>
                                        <NavLink className="text-black transition hover:text-[#632EE3]" to="/about"> About </NavLink>
                                    </li>
                                    <li>
                                        <NavLink className="text-black transition hover:text-[#632EE3]" to="/games"> All Games </NavLink>
                                    </li>

                                </ul>
                            </nav>
                            {
                                loading && <span className="loading loading-bars loading-md"></span>
                            }
                            {
                             !loading &&   user ? (
                                    <div className="flex gap-4">
                                        <div className="flex">
                                            <button onClick={logout} className="flex items-center gap-2 font-medium text-[#632ee3]" to="/register">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                                                Logout
                                            </button>
                                        </div>
                                        <Link to="/profile">
                                            <img className="h-10 w-10 rounded-full object-cover" src={user.photoURL} alt="" />
                                        </Link>
                                    </div>
                                ) : !loading &&(
                                    <>
                                        <div className="flex gap-3">
                                            <Link
                                                className="inline-flex items-center gap-x-2.5 py-1.75 px-5 text-[#632EE3] border border-[#632EE3] rounded-full font-semibold text-base transition hover:bg-[#632EE3] hover:text-white"
                                                to="/login"
                                            >
                                                Login
                                            </Link>

                                            <div className="sm:flex">
                                                <Link
                                                    className="inline-flex items-center gap-x-2.5 py-2 px-5 text-white rounded-full bg-[linear-gradient(125.04deg,#632EE3_5.68%,#9F62F2_88.38%)] font-semibold text-base transition hover:opacity-70"
                                                    to="/register"
                                                >
                                                    Register
                                                </Link>
                                            </div>
                                        </div>
                                    </>
                                )
                            }
                            <div className="block lg:hidden">
                                <button onClick={() => setMenu(!menu)}
                                    className="rounded-sm bg-gray-100 p-2 text-black transition hover:text-gray-600/75"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="size-5"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </header>
        </>
    )
}
