import { useNavigate } from "react-router-dom";
import { registerschema } from "./registerschema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import API from "../components/api";

function Registers() {
    const navigate = useNavigate();

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(registerschema)
    });

    useEffect(() => {
        console.log("register page loaded");
    }, []);

    const onsubmitdata = async (data) => {
        try {
            console.log("try");

            const response = await API.post("/api/users/registers", data);

            console.log(response);

            if (response.data.success === true) {
                alert("registered successfully");
                navigate("/", { state: data });
            }

        } catch (error) {
            console.log("Error:", error);

            if (error.response) {
                console.log(error.response.data.message);
            } else {
                console.log("Server not responding");
            }
        }
    };

    return (
       <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">

        <div className="w-full max-w-sm bg-white p-6 rounded-xl shadow-lg">

            <h1 className="text-2xl font-bold text-blue-600 mb-1 text-center">
                Create Account
            </h1>

            <p className="text-gray-500 text-sm text-center mb-5">
                Register to get started
            </p>

            <form onSubmit={handleSubmit(onsubmitdata)} className="flex flex-col gap-2">

                <label className="text-sm font-medium">Name</label>
                <input
                    type="text"
                    placeholder="Enter name"
                    {...register("name")}
                    className="border border-gray-300 rounded-md p-2 text-sm outline-none focus:border-blue-500"
                />
                <p className="text-red-500 text-xs">{errors.name?.message}</p>

                <label className="text-sm font-medium">Email</label>
                <input
                    type="email"
                    placeholder="Enter email"
                    {...register("email")}
                    className="border border-gray-300 rounded-md p-2 text-sm outline-none focus:border-blue-500"
                />
                <p className="text-red-500 text-xs">{errors.email?.message}</p>

                <label className="text-sm font-medium">Password</label>
                <input
                    type="password"
                    placeholder="Enter password"
                    {...register("password")}
                    className="border border-gray-300 rounded-md p-2 text-sm outline-none focus:border-blue-500"
                />
                <p className="text-red-500 text-xs">{errors.password?.message}</p>

                <label className="text-sm font-medium">Age</label>
                <input
                    type="number"
                    placeholder="Enter age"
                    {...register("age")}
                    className="border border-gray-300 rounded-md p-2 text-sm outline-none focus:border-blue-500"
                />
                <p className="text-red-500 text-xs">{errors.age?.message}</p>

                <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-md mt-3 font-semibold transition"
                >
                    Register
                </button>

            </form>

            <p className="text-center text-xs text-gray-500 mt-4">
                Already have an account? <span className="text-blue-600 font-semibold cursor-pointer" onClick={() => navigate("/")}>Login</span>
            </p>

        </div>
        </div>
    );
}

export default Registers;
