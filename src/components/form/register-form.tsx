import { useRef, useState } from "react"
import type { RegisterForm } from "../../pages/login/register"

type registerFormProps = {
    onSubmit: (data: RegisterForm) => void
}

export default function RegisterForm({ onSubmit }: registerFormProps) {
    const [error, setError] = useState("")


    const nameRef = useRef<HTMLInputElement>(null)
    const emailRef = useRef<HTMLInputElement>(null)
    const genderRef = useRef<HTMLSelectElement>(null)
    const phoneNumberRef = useRef<HTMLInputElement>(null)
    const passwordRef = useRef<HTMLInputElement>(null)

    const buttonRef = useRef<HTMLButtonElement>(null)

    async function onFormSubmit(e: any) {
        e.preventDefault()
        buttonRef.current!.disabled = true

        const name = nameRef.current!.value
        const email = emailRef.current!.value
        const password = passwordRef.current!.value
        const gender = genderRef.current!.value
        const phoneNumber = phoneNumberRef.current!.value

        const error: any = await onSubmit({ phone_number: phoneNumber, name: name, gender: gender, email: email, password: password, role: "peserta" })

        if (error) {
            setError(error)
            buttonRef.current!.disabled = false
        }
    }

    return (
        <>
            <form action="" onSubmit={onFormSubmit}>
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs md:w-sm border p-4">
                    <legend className="fieldset-legend">Register Form</legend>

                    <label className="label">Name</label>
                    <input type="text" className="input" placeholder="john doe" required ref={nameRef} />

                    <label className="label">Email</label>
                    <input type="email" className="input" placeholder="johndoe@gmail.com" required ref={emailRef} />

                    <label className="label">Phone Number</label>
                    <input type="text" className="input" placeholder="0812345678" required ref={phoneNumberRef} />

                    <label className="label">Gender</label>
                    <select className="select" required ref={genderRef} >
                        <option value="">Select gender...</option>
                        <option value="Laki-laki">Laki-laki</option>
                        <option value="Perempuan">Perempuan</option>

                    </select>

                    <label className="label">Password</label>
                    <input type="password" className="input" placeholder="*******" required ref={passwordRef} />

                    <div className="w-full flex justify-end items-end px-6 py-4">
                        <button type="submit" className="btn btn-primary disabled:btn-disabled" ref={buttonRef} >Submit</button>
                    </div>
                    {error ?
                        <div className="w-full flex justify-center text-red-600">
                            <p className="text-md text-center text-red-600">{error}</p>
                        </div> : null}
                </fieldset>

            </form>
        </>
    )
}
