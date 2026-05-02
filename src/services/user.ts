import api from "../api/axios";
import type { LoginForm } from "../pages/login/login";
import type { RegisterForm } from "../pages/login/register";

export async function getUsers() {
    return await api.get("/auth/users")
        .then(response => {
            const responseData = response.data

            console.log(responseData)

            return responseData
        })
        .catch(error => {
            if (error.response) {
                return error.response.data
            }
            else {
                return { message: "Something went wrong", errors: "Error" }
            }
        })
}




export async function loginUser(data: LoginForm) {
    return await api.post("/auth/login", data)
        .then(response => {
            const responseData = response.data

            console.log(responseData)

            return responseData
        })
        .catch(error => {
            if (error.response) {
                return error.response.data
            }
            else {
                return { message: "Something went wrong", errors: "Error" }
            }
        })
}


export async function registerUser(data: RegisterForm) {
    return await api.post("/auth/register", data)
        .then(response => {
            const responseData = response.data

            console.log(responseData)

            return responseData
        })
        .catch(error => {
            if (error.response) {
                console.log(error.response)
                console.log(error.response.data)

                return error.response.data
            }
            else {
                return { message: "Something went wrong", errors: "Error" }
            }
        })
}

export async function logoutUser() {

    await api.post("/auth/logout")
        .then(response => {
            const responseData = response.data

            console.log(responseData)

            return responseData
        })
        .catch(error => {
            if (error.response) {
                console.log(error.response)
                console.log(error.response.data)

                return error.response.data
            }
            else {
                return { message: "Something went wrong", errors: "Error" }
            }
        })

    localStorage.removeItem("token")
    localStorage.removeItem("userId")
    localStorage.removeItem("email")
    localStorage.removeItem("phoneNumber")
    localStorage.removeItem("gender")


}

export async function setCookies(data: any) {
    localStorage.setItem("token", data.token)
    localStorage.setItem("userId", data.id)
    localStorage.setItem("email", data.email)
    localStorage.setItem("phoneNumber", data.phoneNumber)
    localStorage.setItem("gender", data.gender)

}
