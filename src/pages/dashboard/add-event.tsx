import Sidebar from "../../components/dashboard/sidebar/sidebar"
import { postEvent } from "../../services/event"
import { useNavigate } from "react-router-dom"
import EventForm from "../../components/form/event-form"


export type EventForm = {
    formData: FormData

}
export default function AddEvent() {
    const navigate = useNavigate()

    async function onSubmit(data: FormData) {
        const eventResponse = await postEvent(data)

        if (eventResponse.name) {
            navigate("/dashboard/event")
            return
        } else {
            return eventResponse.message
        }
    }

    return (
        <>
            <Sidebar>
                <main>
                    <section className="w-full py-8 flex justify-center items-center">
                        <EventForm onSubmit={onSubmit}></EventForm>
                    </section>
                </main>
            </Sidebar>

        </>
    )
}
