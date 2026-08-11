import React, {useState} from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register(){
    const [email, setEmail] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("");

    const navigate = useNavigate();

    const handleRegister = async() => {
        try{
            await axios.post("http://localhost:5247/api/auth/register",{
                name,
                email,
                phoneNumber: Number(phoneNumber),
                password,
                role: role === "User" ? 2 : 3, // 🔥 FIX

                
            });
            alert("Registered Successfully!");

            navigate("/home");
        }catch(error){
            console.log(error);
            alert("Registration Failed");
        }
    };
return ( <div className="container d-flex justify-content-center align-items-center vh-100">
<div className="card p-4 shadow" style={{ width: "350px" }}> <h3 className="text-center mb-3">Register</h3>
        
        <input type="text" className="form-control mb-3" placeholder="Enter Name" onChange={(e) => setName(e.target.value)} />
        <input type="email" className="form-control mb-3" placeholder="Enter email" onChange={(e) => setEmail(e.target.value)} />
        <input type="text" className="form-control mb-3" placeholder="Enter Mobile Number" onChange={(e) => setPhoneNumber(e.target.value)} />
        <input type="Password" className="form-control mb-3" placeholder="Enter Password" onChange={(e) => setPassword(e.target.value)} />
        <select className="form-control mb-3" value={role} onChange={(e) => setRole(e.target.value)}> 
            <option value="" disabled >Select Role</option>
            <option value="User">User</option>
            <option value="Provider">Provider</option>
        </select>

        <button className="btn btn-primary w-100" onClick={handleRegister}>Register</button>

        <p className="mt-3 text-center">
      Already have an account?{" "}
      <span style={{color: "blue", cursor: "pointer"}} onClick={()=> navigate("/")}>
        Click Here
      </span>
    </p>
    </div>
    </div>
);
}
export default Register;