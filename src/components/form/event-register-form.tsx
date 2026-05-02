import { useRef, useState } from "react"
import type { EventRegisterForm } from "../../pages/event-register/event-register"

type eventFormProps = {
    onSubmit: (data: EventRegisterForm) => void
    userId: number
    userName: string
    eventId: number
    eventName: string
}

export default function EventRegisterForm({ onSubmit, userId, eventId, userName, eventName }: eventFormProps) {
    const [error, setError] = useState("")

    const sizeRef = useRef<HTMLSelectElement>(null)
    const couponRef = useRef<HTMLSelectElement>(null)

    const buttonRef = useRef<HTMLButtonElement>(null)

    async function onFormSubmit(e: any) {
        e.preventDefault()
        buttonRef.current!.disabled = true

        const size = sizeRef.current!.value
        const coupon = couponRef.current!.value


        const error: any = await onSubmit({ user_id: userId, event_id: eventId, size: size, coupon: coupon })

        if (error) {
            setError(error)
            buttonRef.current!.disabled = false
        }
    }

    return (
        <>
            <form action="" onSubmit={onFormSubmit}>
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xxs sm:w-sm md:w-md border p-4">
                    <legend className="fieldset-legend">Event Form</legend>

                    <label className="label">Name</label>
                    <input type="text" className="input input-disabled w-full" placeholder="Safe Run" disabled defaultValue={userName} />

                    <label className="label">Event Name</label>
                    <input type="text" className="input input-disabled w-full" placeholder="Safe Run" disabled defaultValue={eventName} />

                    <label className="label">Size</label>
                    <select className="select w-full" required ref={sizeRef} >
                        <option value="">Select size...</option>
                        <option value="S">S</option>
                        <option value="M">M</option>
                        <option value="L">L</option>
                        <option value="XL">XL</option>
                        <option value="XXL">XXL</option>
                    </select>


                    <label className="label">Coupon</label>
                    <select className="select w-full" required ref={couponRef} >
                        <option value="">Select size...</option>
                        <option value="D-10">D-10</option>
                        <option value="D-20">D-20</option>
                        <option value="D-50">D-50</option>
                    </select>

                    <div className="w-full flex justify-end items-end px-3 py-4">
                        <button type="submit" className="btn btn-primary disabled:btn-disabled" ref={buttonRef} >Submit</button>
                    </div>

                    {error ?
                        <div className="w-full flex justify-center text-red-600">
                            <p className="text-center text-red-600">{error}</p>
                        </div> : null}

                </fieldset>

            </form>
        </>
    )
}
