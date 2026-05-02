import type { ReactElement } from "react"
import { useNavigate } from "react-router-dom"

type Props = {
    children: ReactElement
    navigateUrl: string
}

export default function ProtectedRouteFromUser({ children, navigateUrl }: Props) {
    const token = localStorage.getItem("token")
    const navigate = useNavigate()

    if (token) {
        navigate(navigateUrl)

    }

    return children
}
