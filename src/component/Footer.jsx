import twitter from "../assets/twitter.svg"
import footerLogo from "../assets/logo.png"
import linkedin from "../assets/linkedin.svg"
import facebook from "../assets/facebook.svg"
import email from "../assets/mail.svg"
const Footer = () => {
    return (
        <footer className="bg-black text-[#A1A1AA] pt-7.25 lg:pt-11">
            <div className="container">
                <div className="flex flex-wrap items-start justify-between -mx-3.75">
                    <div className="px-3.75 mt-9 w-full lg:w-4/12">
                        <a href="/" className="flex items-center gap-2.5">
                            <img src={footerLogo} className='w-14' alt="" />
                            <span className="text-white font-bold text-xl">GameHub</span>
                        </a>
                        <p className="mt-4">Your ultimate destination for discovering and supporting indie game developers. Join our community of passionate gamers today.</p>
                    </div>
                    <div className="px-3.75 mt-9 w-6/12 sm:w-auto">
                        <h2 className="text-white font-medium text-xl">Company</h2>
                        <ul className="space-y-4 mt-4">
                            <li><a href="#" className="hover:text-white">About Us</a></li>
                            <li><a href="#" className="hover:text-white">Our Mission</a></li>
                            <li><a href="#" className="hover:text-white">Contact Saled</a></li>
                        </ul>
                    </div>
                    <div className="px-3.75 mt-9 w-6/12 sm:w-auto">
                        <h2 className="text-white font-medium text-xl">Services</h2>
                        <ul className="space-y-4 mt-4">
                            <li><a href="#" className="hover:text-white">Products & Services</a></li>
                            <li><a href="#" className="hover:text-white">Customer Stories</a></li>
                            <li><a href="#" className="hover:text-white">Download Apps</a></li>
                        </ul>
                    </div>
                    <div className="px-3.75 mt-9 w-6/12 sm:w-auto">
                        <h2 className="text-white font-medium text-xl">Information</h2>
                        <ul className="space-y-4 mt-4">
                            <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
                            <li><a href="#" className="hover:text-white">Join Us</a></li>
                        </ul>
                    </div>
                    <div className="px-3.75 mt-9 w-6/12 sm:w-auto">
                        <h2 className="text-white font-medium text-xl">Social Links</h2>
                        <ul className="space-y-3 mt-4">
                            <li>
                                <a href="#" className="hover:text-white flex items-center gap-2">
                                    <img src={twitter} className="w-5 shrink-0" alt="" />
                                    @GameHub.IO
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-white flex items-center gap-2">
                                    <img src={linkedin} className="w-5 shrink-0" alt="" />
                                    @GameHub.IO
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-white flex items-center gap-2">
                                    <img src={facebook} className="w-5 shrink-0" alt="" />
                                    @GameHub.IO
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-white flex items-center gap-2">
                                    <img src={email} className="w-5 shrink-0" alt="" />
                                    support@GameHub.io
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="text-center mt-12 lg:mt-20 py-7.5 border-t border-[#E5E7EB35]">
                    <p className="text-[#FAFAFA]">Copyright © 2025 - All right reserved</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;