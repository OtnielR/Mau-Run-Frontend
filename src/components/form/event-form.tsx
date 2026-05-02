import { useRef, useState } from "react"
import type { EventForm } from "../../pages/dashboard/add-event"

type eventFormProps = {
    onSubmit: (data: FormData) => void
}

export default function EventForm({ onSubmit }: eventFormProps) {
    const [error, setError] = useState("")

    const nameRef = useRef<HTMLInputElement>(null)
    const fileRef = useRef<HTMLInputElement>(null)
    const amountRef = useRef<HTMLInputElement>(null)
    const quotaRef = useRef<HTMLInputElement>(null)
    const descriptionRef = useRef<HTMLInputElement>(null)
    const dateRef = useRef<HTMLInputElement>(null)
    const cityRef = useRef<HTMLSelectElement>(null)
    const typeRef = useRef<HTMLSelectElement>(null)

    const buttonRef = useRef<HTMLButtonElement>(null)

    async function onFormSubmit(e: any) {
        e.preventDefault()
        buttonRef.current!.disabled = true


        const file = fileRef.current!.files?.[0]
        const name = nameRef.current!.value
        const amount = amountRef.current!.value
        const quota = quotaRef.current!.value
        const description = descriptionRef.current!.value
        const date = dateRef.current!.value
        const city = cityRef.current!.value
        const type = typeRef.current!.value

        const formData = new FormData()

        if (!file) {
            buttonRef.current!.disabled = false
            return
        }

        formData.append("image", file)
        formData.append("name", name)
        formData.append("amount", amount)
        formData.append("quota", quota)
        formData.append("description", description)
        formData.append("date", date)
        formData.append("city", city)
        formData.append("type", type)

        const error: any = await onSubmit(formData)

        if (error) {
            setError(error)
            buttonRef.current!.disabled = false
        }
    }

    return (
        <>
            <form action="" onSubmit={onFormSubmit}>
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs md:w-sm border p-4">
                    <legend className="fieldset-legend">Event Form</legend>

                    <label className="label">Name</label>
                    <input type="text" className="input w-full" placeholder="Safe Run" required ref={nameRef} />

                    <label className="label">Image</label>
                    <input type="file" className="file-input w-full file-input-primary" placeholder="" required ref={fileRef} />

                    <label className="label">City</label>
                    <select className="select w-full" required ref={cityRef} >
                        <option value="">Select city...</option>
                        <option value="Jakarta">Jakarta</option>
                        <option value="Yogyakarta">Yogyakarta</option>
                        <option value="Semarang">Semarang</option>
                        <option value="Kendl">Kendal</option>
                    </select>


                    <label className="label">Type</label>
                    <select className="select w-full" required ref={typeRef} >
                        <option value="">Select type...</option>
                        <option value="3k">3k</option>
                        <option value="5k">5k</option>
                        <option value="10k">10k</option>
                        <option value="Half Maraton">Half Maraton</option>
                        <option value="Full Maraton">Full Maraton</option>
                    </select>

                    <label className="label">Date</label>
                    <input type="date" className="input w-full" placeholder="" required ref={dateRef} />

                    <label className="label">Price</label>
                    <input type="number" className="input w-full" placeholder="" required ref={amountRef} />

                    <label className="label">Quota</label>
                    <input type="number" className="input w-full" placeholder="" required ref={quotaRef} />

                    <label className="label">Description</label>
                    <input type="text" className="input w-full" placeholder="" required ref={descriptionRef} />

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
