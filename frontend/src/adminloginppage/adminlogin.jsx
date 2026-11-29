import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

function Adminlogin() {
    const[remember,setRemember]=useState("");
    const[adminlogindata,setadminlogindata]=useState({
        email:"",
        password:"",
    })
function handlechange(e) {
    e.preventDefault();
    setadminlogindata({
      ...adminlogindata,
      [e.target.name]: e.target.value
    })
  }

const navigate=useNavigate();
  
const location=useLocation();
const regdata=location.state;

  const handleSubmit=(e)=>{
    e.preventDefault();

    console.log(adminlogindata.email)
    console.log(regdata.name)
    if(adminlogindata.password===regdata.password && adminlogindata.email===regdata.email){
        alert("login successfull")
        navigate("/admin",{state:adminlogindata})

    }else{
      alert("data unmatched")
    }
    
  }
  
  
    return ( 
       <div className="p-6 bg-gray-100">
      <div className="p-4 bg-white border max-w-sm mx-auto">

        <h1 className="text-blue-500 text-center text-xl">ReUseHub</h1>
        <p className="text-gray-500 text-center mb-4">Give Products a Second Life.</p>
        <h2 className="text-center text-blue-500 mb-4">ADMIN LOGIN</h2>

        <form onSubmit={handleSubmit}>
          <label className="block mb-1">Email Address</label>

          <input type="email" required placeholder="Enter your email" name="email" value={adminlogindata.email} onChange={handlechange} className="border p-2 w-full mb-3" />

          <label className="block mb-1">Password</label>

          <input type="password" required placeholder="Enter your password" name="password" value={adminlogindata.password} onChange={handlechange} className="border p-2 w-full mb-3" />

          <div className="mb-3">
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="mr-2" />
            <p>Remember Me</p>
            <br />
          </div>
            <button type="submit" className="bg-blue-500 text-white p-2 w-full">LOGIN</button>
         
        </form>

        <div className="text-center mt-4">
          <p>Don't have an account?</p>
          <Link to="/registeradmin" className="text-blue-500 hover:underline">Register Here</Link>
        </div>

      </div>
    </div>
     );
}

export default Adminlogin;