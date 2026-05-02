import api from "../api/axios"

export async function getDashboard() {
    return await api.get("/auth/dashboard")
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


