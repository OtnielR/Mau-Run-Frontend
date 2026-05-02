
import Navbar from "../../components/navbar/navbar"
import { loginUser, setCookies } from "../../services/user"
import { useNavigate } from "react-router-dom"
import LoginForm from "../../components/form/login-form"

export type LoginForm = {
    email: string
    password: string
}

export default function Login() {
    const navigate = useNavigate()

    async function onSubmit(data: LoginForm) {
        const loginResponse = await loginUser(data)

        if (loginResponse.token) {
            setCookies(loginResponse)
            if (loginResponse.role == "admin") {
                navigate("/dashboard")
            } else {
                navigate("/")
            }
            return
        } else {
            return loginResponse.message
        }
    }

    return (
        <>
            <Navbar />
            <main>
                <section className="w-full min-h-screen  flex justify-center items-center">
                    <LoginForm onSubmit={onSubmit}></LoginForm>
                </section>
            </main>

        </>
    )
}
