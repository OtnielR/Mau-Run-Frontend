import api from "../api/axios";
import type { EventRegisterForm } from "../pages/event-register/event-register";

export async function postEventRegister(data: EventRegisterForm) {
    return await api.post("/event-registers", data)
        .then(response => {
            const responseData = response.data

            console.log(responseData)

            return responseData
        })
        .catch(error => {
            if (error.response) {
                console.log(error.response)

                return error.response.data
            }
            else {
                return { message: "Something went wrong", errors: "Error" }
            }
        })
}

