import { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";

function Adminlayout() {
    const location=useLocation();
    const logdata=location.state;

    useEffect(()=>{
    console.log(logdata?.email)
    },)
      
    

    return (  
       < div>
            <nav>
                <Link to={"admindashboard"}>admindashboard</Link><br/>
                <Link to={"adminprofile"}>adminprofile</Link><br/>
                <Link to={"categorymanagement"}>categorymanagement</Link><br/>
                <Link to={"exchangemanagement"}>exchangemanagement</Link><br/>
                <Link to={"productmanagement"}>productmanagement</Link><br/>
                <Link to={"reportmanagement"}>reportmanagement</Link><br/>
                <Link to={"usermanagement"}>usermanagement</Link><br/>
            </nav>
            <Outlet></Outlet>


        </div>
    );
}

export default Adminlayout;