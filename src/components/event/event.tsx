import { useState, useEffect } from "react"
import { getEventsPaginated } from "../../services/event"
import { Link, useSearchParams } from "react-router-dom"
import { getImageUrl } from "../../api/image"

export default function Event() {
    const [events, setEvents] = useState<any>()
    const [searchParams] = useSearchParams()

    const page = searchParams.get("page") ?? "1"

    async function fetchData() {
        const eventResponse = await getEventsPaginated(page)


        console.log(eventResponse)

        setEvents(eventResponse)
    }

    useEffect(() => {
        fetchData()
    }, [])

    return (
        <>
            <section className="px-2 md:px-12 py-8 flex flex-col gap-6">
                <div className="px-2">
                    <h1 className="text-xl font-bold">Event Details</h1>
                    <p className="text-sm text-gray-800">Here was the list of all event available</p>
                </div>
                <div>

                    {events ?
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 md:px-8">
                            {events.data.map((event: any, i: number) => (
                                <div key={i} className="card bg-base shadow-sm">
                                    <figure>
                                        <img src={getImageUrl(event.image_url)} alt="" />
                                    </figure>
                                    <div className="card-body">
                                        <h2 className="card-title">{event.name}</h2>

                                        <div className="grid grid-cols-2 gap-2">
                                            <p className="">Type: {event.type}</p>
                                            <p className="">City: {event.city}</p>
                                            <p className="">Price: Rp. {event.amount}</p>
                                            <p className="">Date: {event.date}</p>
                                        </div>
                                        <p className="">{event.description}</p>
                                        <div className="card-action w-full flex justify-end mt-2">
                                            <Link to={`/event/${event.id}`} className="btn btn-primary">Details</Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        : null}
                </div>
                {events ?
                    <div className="w-full flex justify-center">
                        <div className="join">
                            {events.current_page != 1 ?
                                <a href={`/?page=${Number(page) - 1}`} className="join-item btn">{'<'}</a>
                                : null}
                            <a href={`/?page=${page}`} className="join-item btn">{page}</a>
                            {events.last_page != page ?
                                < a href={`/?page=${Number(page) + 1}`} className="join-item btn">{'>'}</a>
                                : null}
                        </div>
                    </div>
                    : null}

            </section>
        </>
    )
}
