import React, { useState } from "react";
import axios from "axios";
function Login({ onLogin }) {

    const [username,setUsername] = useState("");
    const [password,setPassword] = useState("");

    const handleLogin = () => {

    axios.post(
        "http://localhost:8081/auth/login",
        {
            username,
            password
        }
    )
    .then((response) => {

        if(response.data === "Login Success"){

            localStorage.setItem(
                "loggedIn",
                "true"
            );

            onLogin();

        }else{

            alert("Invalid Credentials");

        }

    })
    .catch((error) => {

        console.log(error);
        alert("Login Failed");

    });
};

    return(

        <div className="login-container">

            <div className="login-card">

                <h2>Login</h2>

                <input
                    className="form-control mb-2"
                    placeholder="Username"
                    onChange={(e)=>setUsername(e.target.value)}
                />

                <input
                    type="password"
                    className="form-control mb-2"
                    placeholder="Password"
                    onChange={(e)=>setPassword(e.target.value)}
                />

                <button
                    className="btn btn-primary"
                    onClick={handleLogin}
                >
                    Login
                </button>

            </div>

        </div>
    );
}

export default Login;