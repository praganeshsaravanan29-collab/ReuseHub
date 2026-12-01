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
        <div className="p-5">
            <h1 className="text-2xl font-bold text-blue-500 mb-4 text-center">
                Register
            </h1>

            <form onSubmit={handleSubmit(onsubmitdata)} className="flex flex-col gap-2">

                <input type="text" placeholder="Enter name" {...register("name")} className="border p-2" />
                <p className="text-red-500">{errors.name?.message}</p>

                <input type="email" placeholder="Enter email" {...register("email")} className="border p-2" />
                <p className="text-red-500">{errors.email?.message}</p>

                <input type="password" placeholder="Enter password" {...register("password")} className="border p-2" />
                <p className="text-red-500">{errors.password?.message}</p>

                <input type="number" placeholder="Enter age" {...register("age")} className="border p-2" />
                <p className="text-red-500">{errors.age?.message}</p>

                <button type="submit" className="bg-blue-500 text-white p-2">
                    Register
                </button>

            </form>
        </div>
    );
}

export default Registers;
