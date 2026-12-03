import { useState, useEffect } from "react";
import API from "../components/api";

function Admindashboard() {

    const [userdata, setUserdata] = useState([]);

    useEffect(() => {
        const getdata = async () => {
            try {
                const token=localStorage.getItem("token")
                const response = await API.get("/api/users/getuser",{
                    headers:{
                        Authorization:`Bearer ${token}`
                    }
                });
                if (response.data.success === true) {
                    setUserdata(response.data.data);
                }
            } catch (error) {
                console.log(error);
            }
        };

        getdata();
    }, []);

    return (
        <div className="min-h-screen bg-green-50 p-8">

            <h1 className="text-3xl font-bold text-green-700 text-center bg-green-100 p-4 rounded-lg">
                ReuseHub - Admin Dashboard
            </h1>

            <h2 className="text-xl font-semibold text-gray-700 mt-8">
                Total Users: {userdata.length}
            </h2>

            <h2 className="text-2xl font-bold text-green-700 mt-6 mb-4">
                Registered Users
            </h2>

            <table className="w-full bg-white shadow-md rounded-lg overflow-hidden">

                <thead className="bg-green-600 text-white">
                    <tr>
                        <th className="p-3">S.No</th>
                        <th className="p-3">User ID</th>
                        <th className="p-3">Name</th>
                        <th className="p-3">Email</th>
                        <th className="p-3">Age</th>
                    </tr>
                </thead>

                <tbody>
                    {userdata.map((user, index) => (
                        <tr key={user._id} className="text-center hover:bg-green-100">
                            <td className="p-3 border">{index + 1}</td>
                            <td className="p-3 border">{user._id}</td>
                            <td className="p-3 border">{user.name}</td>
                            <td className="p-3 border">{user.email}</td>
                            <td className="p-3 border">{user.age}</td>
                        </tr>
                    ))}
                </tbody>

            </table>

        </div>
    );
}

export default Admindashboard;