import Navbar from "../../components/navbar/navbar"
import EventRegisterForm from "../../components/form/event-register-form"
import { useParams } from "react-router-dom"
import { useState, useEffect } from "react"
import { getEventRegisterByEventId, getEvent } from "../../services/event"
import { useNavigate } from "react-router-dom"
import { getImageUrl } from "../../api/image"
import { postEventRegister } from "../../services/event-register"

export type EventRegisterForm = {
    user_id: number
    event_id: number
    size: string
    coupon: string
}

export default function EventRegister() {
    const [event, setEvent] = useState<any>()
    const [eventRegisters, setEventRegisters] = useState<any>([])
    const params = useParams<{ id: string }>()
    const navigate = useNavigate()

    const userName = localStorage.getItem("userName")
    const userId = localStorage.getItem("userId")

    if (!userName || !userId) {
        navigate("/login")
        return
    }

    async function fetchData() {
        if (!params.id) {
            navigate("/")
            return
        }

        const eventResponse = await getEvent(params.id)
        const eventRegistersResponse = await getEventRegisterByEventId(params.id)

        console.log(eventResponse)
        console.log(eventRegistersResponse)

        setEvent(eventResponse)
        setEventRegisters(eventRegistersResponse)

    }

    async function onSubmit(data: EventRegisterForm) {
        const registerResponse = await postEventRegister(data)

        if (registerResponse.id) {
            navigate(`/`)
            return
        } else {
            return registerResponse.message
        }

    }

    useEffect(() => {
        fetchData()
    }, [])

    return (
        <>

            <Navbar />

            {event && eventRegisters ?

                <section className="py-10 pt-20 px-4 md:py-18 md:px-8 flex flex-col gap-6">
                    <dialog id="my_modal_2" className="modal">
                        <div className="modal-box">
                            <EventRegisterForm onSubmit={onSubmit} userId={Number(userId)} userName={userName} eventId={Number(event.id)} eventName={event.name}></EventRegisterForm>
                        </div>
                        <form method="dialog" className="modal-backdrop">
                            <button>close</button>
                        </form>
                    </dialog>
                    <div className="px-2">
                        <h1 className="text-xl font-bold">Event Details</h1>
                        <p className="text-sm text-gray-800">The detail for the event register</p>
                    </div>

                    <div className="card md:card-side card-sm sm:card-md md:card-lg bg-base shadow-sm">
                        <figure>
                            <img src={getImageUrl(event.image_url)} alt="" />
                        </figure>
                        <div className="card-body flex flex-col gap-2 md:gap-6">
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
                            <div className="card-action w-full flex justify-end mt-2">
                                <button onClick={() => document.getElementById('my_modal_2')!.showModal()} className="btn btn-primary">Daftar Event</button>
                            </div>
                        </div>
                    </div>

                </section>
                : null}
        </>
    )
}
