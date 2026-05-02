import type { ReactElement } from "react";
import { Home, Trophy, Calendar, User, Ham } from "lucide-react";
import { Link } from "react-router-dom";
import { logoutUser } from "../../../services/user";
import { useNavigate } from "react-router-dom";
import { Menu } from "lucide-react";

type Props = {
    children: ReactElement
}

export default function Sidebar({ children }: Props) {
    const navigate = useNavigate()
    const userEmail = localStorage.getItem("email")

    async function onLogout() {
        await logoutUser()
        navigate("/login")
    }


    return (
        <>
            <div className="drawer md:drawer-open">
                <input id="my-drawer-3" type="checkbox" className="drawer-toggle" />
                <div className="drawer-content p-6 px-8 flex flex-col gap-4">
                    <label htmlFor="my-drawer-3" className="btn w-10 drawer-button lg:hidden">
                        <Menu className="scale-300" size={32} />
                    </label>
                    {children}
                </div>
                <div className="drawer-side bg-base-200 flex flex-col pb-4 px-2">
                    <div className="w-full px-3 py-2 text-center text-lg  flex justify-center items-center">
                        <div className="w-14">
                            <img className="scale-130" src="/logo.png" alt="" />
                        </div>
                    </div>

                    <div className="flex-1 px-3">
                        <label htmlFor="">Analisis</label>
                        <ul id="" className="menu bg-base-200 max-h-screen w-50 p-4 gap-2">
                            <li >
                                <Link to="/dashboard" className="link link-hover"><Home size={14} /> Home</Link>
                            </li>
                            <li>
                                <Link to="/dashboard/event" className="link link-hover " >
                                    <Trophy size={14} />Show Event</Link>
                            </li>
                            <li >
                                <Link to="/dashboard/users" className="link link-hover" ><User size={14} /> Show User</Link>
                            </li>

                        </ul>

                        <label htmlFor="">Action</label>
                        <ul id="" className="menu bg-base-200 max-h-screen w-50 p-4 gap-2">
                            <li >
                                <Link to="/dashboard/event-add" className="link link-hover" ><Calendar size={14} /> Add Event</Link>
                            </li>

                        </ul>
                    </div>
                    <div className="w-full flex flex-col gap-3 justify-between items-center">
                        <div className="flex md:justify-center md:items-center gap-2">
                            <div className="flex justify-center  w-10 h-10 bg-base-300 rounded-full border border-gray-700 text-2xl items-center text-center">
                                A
                            </div>
                            <div className="text-sm">
                                <p className="text-gray-600">{userEmail}</p>

                                <a onClick={() => onLogout()} className="link link-hover ">Logout</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
