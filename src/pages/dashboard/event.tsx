import { useState, useEffect } from "react"
import { getEventsPaginated } from "../../services/event"
import Sidebar from "../../components/dashboard/sidebar/sidebar"
import { getImageUrl } from "../../api/image"
import { Link, useNavigate, useSearchParams } from "react-router-dom"

export default function DashboardEvent() {
    const [searchParams] = useSearchParams()
    const [events, setEvents] = useState<any>()
    const navigate = useNavigate()

    const page = searchParams.get("page") ?? "1"

    async function fetchData() {
        const eventsResponse = await getEventsPaginated(page)

        if (!eventsResponse) {
            return
        }

        setEvents(eventsResponse)
    }

    useEffect(() => {
        fetchData()
    }, [])

    return (
        <>
            <Sidebar>
                <main className="flex flex-col gap-8">
                    <div>
                        <h1 className="text-xl font-bold">Event Tables</h1>
                        <p className="text-sm text-gray-800">Here was the list of all event available</p>
                    </div>
                    <div className="rounded-box border border-base-300 overflow-auto">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>No</th>
                                    <th className="w-38">Image</th>
                                    <th>Name</th>
                                    <th>Type</th>
                                    <th>City</th>
                                    <th>Date</th>
                                </tr>
                            </thead>
                            {events ?

                                <tbody>
                                    {
                                        events.data.map((event: any, i: string) => (
                                            <tr onClick={() => navigate(`/dashboard/event/${event.id}`)} className="cursor-pointer hover:bg-base-300">
                                                <td>{i + 1}</td>
                                                <td><img className="rounded-md" src={getImageUrl(event.image_url)} alt="" /></td>
                                                <td>{event.name}</td>
                                                <td>{event.type}</td>
                                                <td>{event.city}</td>
                                                <td>{event.date}</td>
                                            </tr>
                                        ))
                                    }
                                </tbody>
                                : null}
                        </table>
                    </div>
                    {events ?
                        <div className="w-full flex justify-center">
                            <div className="join">
                                {events.current_page != 1 ?
                                    < a href={`/dashboard/event?page=${Number(page) - 1}`} className="join-item btn">{'<'}</a>
                                    : null}
                                <a href={`/dashboard/event?page=${page}`} className="join-item btn">{page}</a>
                                {events.last_page != page ?
                                    <a href={`/dashboard/event?page=${Number(page) + 1}`} className="join-item btn">{'>'}</a>
                                    : null}
                            </div>
                        </div>
                        : null}
                </main>

            </Sidebar >

        </>
    )
}
