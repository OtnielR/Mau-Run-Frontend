import { useState, useEffect, } from "react"
import { Link } from "react-router-dom"
import { logoutUser } from "../../services/user"
import { useNavigate } from "react-router-dom"

export default function Navbar() {
    const token = localStorage.getItem("token")
    const navigate = useNavigate()

    const [isScrolled, setIsScrolled] = useState(false)


    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50)
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    async function onLogout() {
        await logoutUser()
        navigate("/login")
    }

    return (
        <>
            <nav className={`navbar fixed top-0 h-8 px-8 transition-all duration-400 z-80 ${isScrolled ? "bg-base-100 shadow-sm" : "bg-transparent"}`}>
                <div className="flex-1">
                    <a href="/" className={`btn w-16 ${isScrolled ? "btn-ghost border-none" : " bg-transparent shadow-none border-none"}`}>
                        <img className="scale-180" src={`/logo.png`} alt="" />
                    </a>
                </div>
                <div className="flex-none">
                    <div className="menu menu-horizontal gap-4 text-lg">
                        {!token ?
                            <div>
                                <Link to={"/login"} className={`btn  ${isScrolled ? "border-none btn-ghost" : "bg-transparent shadow-none border-none"}`}>
                                    Login
                                </Link>
                                <Link to={"/register"} className={`btn  ${isScrolled ? "border-none btn-ghost" : "bg-transparent shadow-none border-none"}`}>
                                    Register
                                </Link>
                            </div>
                            : <div>
                                <button onClick={onLogout} className={`btn  ${isScrolled ? "border-none btn-ghost" : "bg-transparent shadow-none border-none"}`}>
                                    Logout
                                </button>
                            </div>}
                    </div>
                </div>
            </nav>

        </>
    )
}
