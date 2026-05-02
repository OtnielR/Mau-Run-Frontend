import Sidebar from "../../components/dashboard/sidebar/sidebar"
import { getDashboard } from "../../services/dashboard"
import { useState, useEffect } from "react"
import { User, Calendar, Book } from "lucide-react"
import { Link } from "react-router-dom"

export default function DashboardHome() {
    const [users, setUsers] = useState([])
    const [events, setEvents] = useState([])
    const [eventRegisters, setEventRegisters] = useState([])

    async function fetchData() {
        const dashboardResponse = await getDashboard()

        if (!dashboardResponse.data) {
            return
        }

        console.log(dashboardResponse)

        setUsers(dashboardResponse.data.users)
        setEvents(dashboardResponse.data.events)
        setEventRegisters(dashboardResponse.data.eventRegisters)
    }

    useEffect(() => {
        fetchData()
    }, [])

    return (
        <>
            <Sidebar>
                <main className="flex flex-col gap-8">
                    <div>
                        <h1 className="text-xl font-bold">Home</h1>
                        <p className="text-sm text-gray-800">Here was the list of all data available</p>
                    </div>
                    <div>
                        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                            {users.length > 0 ?
                                <div className="card border border-base-200 shadow-md card-xs px-2">
                                    <div className="card-body flex flex-col gap-3">
                                        <Link to="/dashboard/users" className="card-title link link-hover">Users</Link>
                                        <div className="flex justify-between items-center px-4 py-4">
                                            <div>
                                                <User size={56} />
                                            </div>
                                            <div>
                                                <p className="font-bold text-5xl">{users.length}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                :
                                null}

                            {events.length > 0 ?
                                <div className="card border border-base-200 shadow-md card-xs px-2">
                                    <div className="card-body flex flex-col gap-3">
                                        <Link to="/dashboard/event" className="card-title link link-hover">Events</Link>
                                        <div className="flex justify-between items-center px-4 py-4">
                                            <div>
                                                <Calendar size={56} />
                                            </div>
                                            <div>
                                                <p className="font-bold text-5xl">{events.length}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                :
                                null}

                            {eventRegisters.length > 0 ?
                                <div className="card border border-base-200 shadow-md card-xs px-2">
                                    <div className="card-body flex flex-col gap-3">
                                        <Link to="/dashboard/event-registers" className="card-title link link-hover">Event Register</Link>
                                        <div className="flex justify-between items-center px-4 py-4">
                                            <div>
                                                <Book size={56} />
                                            </div>
                                            <div>
                                                <p className="font-bold text-5xl">{eventRegisters.length}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                :
                                null}


                        </div>
                    </div>
                </main>

            </Sidebar>

        </>
    )
}
