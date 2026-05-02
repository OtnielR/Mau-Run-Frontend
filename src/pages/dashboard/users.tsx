import { useState, useEffect } from "react"
import { getUsers } from "../../services/user"
import Sidebar from "../../components/dashboard/sidebar/sidebar"
import { getImageUrl } from "../../api/image"

export default function DashboardUsers() {
    const [users, setUsers] = useState([])

    async function fetchData() {
        const usersResponse = await getUsers()

        if (!usersResponse) {
            return
        }

        setUsers(usersResponse)
    }

    useEffect(() => {
        fetchData()
    }, [])

    return (
        <>
            <Sidebar>
                <main className="flex flex-col gap-8">
                    <div>
                        <h1 className="text-xl font-bold">Users Tables</h1>
                        <p className="text-sm text-gray-800">Here was the list of all users available</p>
                    </div>
                    <div className="rounded-box border border-base-300 overflow-auto">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>No</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                    <th>Phone Number</th>
                                    <th>Gender</th>
                                </tr>
                            </thead>
                            {users.length > 0 ?

                                <tbody>
                                    {
                                        users.map((user: any, i) => (
                                            <tr className="hover:bg-base-300">
                                                <td>{i + 1}</td>
                                                <td>{user.name}</td>
                                                <td>{user.email}</td>
                                                <td>{user.role}</td>
                                                <td>{user.phone_number}</td>
                                                <td>{user.gender}</td>
                                            </tr>
                                        ))
                                    }

                                </tbody>
                                : null}
                        </table>
                    </div>
                </main>

            </Sidebar>

        </>
    )
}
