import Navbar from "../../components/navbar/navbar"
import { registerUser, setCookies } from "../../services/user"
import { useNavigate } from "react-router-dom"
import RegisterForm from "../../components/form/register-form"

export type RegisterForm = {
    name: string
    email: string
    password: string
    gender: string
    phone_number: string
    role: string
}

export default function Register() {
    const navigate = useNavigate()

    async function onSubmit(data: RegisterForm) {
        try {
            const registerResponse = await registerUser(data)

            if (registerResponse.token) {
                setCookies(registerResponse)
                if (registerResponse.role == "admin") {
                    navigate("/dashboard")
                } else {
                    navigate("/")
                } return
            } else {
                return registerResponse.message
            }
        } catch (err) {
            console.error(err)
        }
    }

    return (
        <>
            <Navbar />
            <main>
                <section className="w-full min-h-screen flex justify-center items-center">
                    <RegisterForm onSubmit={onSubmit}></RegisterForm>
                </section>
            </main>

        </>
    )
}
