import { useRef, useState } from "react"
import type { LoginForm } from "../../pages/login/login"

type loginFormProps = {
    onSubmit: (data: LoginForm) => void
}

export default function LoginForm({ onSubmit }: loginFormProps) {
    const [error, setError] = useState("")

    const emailRef = useRef<HTMLInputElement>(null)
    const passwordRef = useRef<HTMLInputElement>(null)

    const buttonRef = useRef<HTMLButtonElement>(null)

    async function onFormSubmit(e: any) {
        e.preventDefault()
        buttonRef.current!.disabled = true

        const email = emailRef.current!.value
        const password = passwordRef.current!.value

        const error: any = await onSubmit({ email: email, password: password })

        if (error) {
            setError(error)
            buttonRef.current!.disabled = false
        }
    }

    return (
        <>
            <form action="" onSubmit={onFormSubmit}>
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs md:w-sm border p-4">
                    <legend className="fieldset-legend">Login Form</legend>

                    <label className="label">Email</label>
                    <input type="email" className="input" placeholder="johndoe@gmail.com" required ref={emailRef} />

                    <label className="label">Password</label>
                    <input type="password" className="input" placeholder="*******" required ref={passwordRef} />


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
