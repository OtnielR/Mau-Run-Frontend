import { useParams } from "react-router-dom"
import { useState, useEffect } from "react"
import { getEventRegisterByEventId, getEvent } from "../../services/event"
import { useNavigate } from "react-router-dom"
import { getImageUrl } from "../../api/image"
import Sidebar from "../../components/dashboard/sidebar/sidebar"


export default function EventDetails() {
    const [event, setEvent] = useState<any>()
    const [eventRegisters, setEventRegisters] = useState<any>([])
    const params = useParams<{ id: string }>()
    const navigate = useNavigate()



    async function fetchData() {
        if (!params.id) {
            navigate("/dashboard/event")
            return
        }

        const eventResponse = await getEvent(params.id)
        const eventRegistersResponse = await getEventRegisterByEventId(params.id)


        setEvent(eventResponse)
        setEventRegisters(eventRegistersResponse)

    }

    useEffect(() => {
        fetchData()
    }, [])

    return (
        <>

            <Sidebar>

                <div>

                    {event && eventRegisters ?

                        <section className=" flex flex-col gap-6">
                            <div className="px-2">
                                <h1 className="text-xl font-bold">Event Details</h1>
                                <p className="text-sm text-gray-800">The detail for the event register</p>
                            </div>

                            <div className="flex  justify-center items-center">
                                <div className="w-full md:w-1/2 card  card-lg bg-base shadow-sm">
                                    <figure>
                                        <img src={getImageUrl(event.image_url)} alt="" />
                                    </figure>
                                    <div className="card-body flex flex-col gap-6">
                                        <h2 className="card-title">{event.name}</h2>

                                        <div className="grid grid-cols-2 gap-2">
                                            <p className="">Type: {event.type}</p>
                                            <p className="">City: {event.city}</p>
                                            <p className="">Price: Rp. {event.amount}</p>
                                            <p className="">Date: {event.date}</p>
                                            <p className="">Max Quota: {event.quota}</p>
                                            <p className={`${(event.quota - eventRegisters.length) > 0 ? "text-green-600" : "text-red-600"}`}>Available Quota: {event.quota - eventRegisters.length}</p>
                                        </div>
                                        <p className="">{event.description}</p>

                                    </div>
                                </div>
                            </div>

                            <div className="px-2">
                                <h1 className="text-xl font-bold">User Participant</h1>
                                <p className="text-sm text-gray-800">The detail for the user that participate in this event</p>
                            </div>



                            <div className="rounded-box border border-base-300 overflow-auto">
                                <table className="table">
                                    <thead>
                                        <tr>
                                            <th>No</th>
                                            <th>Name</th>
                                            <th>Email</th>
                                            <th>Size</th>
                                            <th>Phone Number</th>
                                            <th>Gender</th>

                                            <th>Coupon</th>
                                        </tr>
                                    </thead>
                                    {eventRegisters ?

                                        <tbody>
                                            {
                                                eventRegisters.map((event: any, i: string) => (
                                                    <tr className=" hover:bg-base-300">
                                                        <td>{i + 1}</td>
                                                        <td>{event.user.name}</td>
                                                        <td>{event.user.email}</td>
                                                        <td>{event.size}</td>
                                                        <td>{event.user.role}</td>
                                                        <td>{event.user.phone_number}</td>
                                                        <td>{event.user.gender}</td>
                                                        <td>{event.coupon}</td>
                                                    </tr>
                                                ))
                                            }
                                        </tbody>
                                        : null}
                                </table>
                            </div>

                        </section>
                        : null}

                </div>
            </Sidebar>

        </>
    )
}
