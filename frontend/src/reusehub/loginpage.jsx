import { useNavigate } from "react-router-dom";

function Loginpage() {

    const navigate = useNavigate();

    function adminlogin() {
        navigate("/adminloginpage");
    }

    function userlogin() {
        navigate("//");
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-stone-100 to-amber-100">

            <div className="bg-white p-10 rounded-2xl shadow-xl text-center w-96">

                <h1 className="text-4xl font-bold text-amber-800 mb-3">
                    ReUseHub
                </h1>

                <p className="text-gray-500 mb-8">
                    Give Products a Second Life.
                </p>

                <h2 className="text-xl font-semibold text-gray-700 mb-6">
                    Choose Your Login
                </h2>

                <div className="flex flex-col gap-5">

                    <button
                        onClick={adminlogin}
                        className="w-full bg-stone-600 text-white py-3 rounded-lg hover:bg-amber-800 transition duration-300"
                    >
                        Admin Login
                    </button>

                    <button
                        onClick={userlogin}
                        className="w-full bg-stone-600 text-white py-3 rounded-lg hover:bg-stone-700 transition duration-300"
                    >
                        User Login
                    </button>

                </div>

            </div>

        </div>
    );
}

export default Loginpage;
