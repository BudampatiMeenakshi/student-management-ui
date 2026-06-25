import React from "react";

function Navbar() {

    const logout = () => {
        localStorage.removeItem("loggedIn");
        window.location.reload();
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-4">

            <h3 className="text-white">
                🎓 Student Management System
            </h3>

            <button
                className="btn btn-light ms-auto"
                onClick={logout}
            >
                Logout
            </button>

        </nav>
    );
}

export default Navbar;