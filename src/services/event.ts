import api from "../api/axios";

export async function getEventRegisterByEventId(eventId: string) {
    return await api.get(`/events/event-register/${eventId}`)
        .then(response => {
            const responseData = response.data

            console.log(responseData)

            return responseData
        })
        .catch(error => {
            if (error.response) {
                return error.response.data
            } else {
                return { message: "Something went wrong ", errors: "Error" }
            }
        })
}



export async function getEvent(id: string) {
    return await api.get(`/events/${id}`)
        .then(response => {
            const responseData = response.data

            console.log(responseData)

            return responseData
        })
        .catch(error => {
            if (error.response) {
                return error.response.data
            } else {
                return { message: "Something went wrong ", errors: "Error" }
            }
        })
}

export async function getEventsPaginated(page: string) {
    return await api.get(`/events?page=${page}`)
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

export async function postEvent(data: FormData) {
    return await api.post("/events", data, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    })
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
