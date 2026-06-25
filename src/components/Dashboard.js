import React, { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {

    const [count, setCount] = useState(0);
    const [topper, setTopper] = useState({});

    useEffect(() => {

        axios.get("http://localhost:8081/students/count")
            .then(response => {
                setCount(response.data);
            })
            .catch(error => {
                console.log(error);
            });

        axios.get("http://localhost:8081/students/topper")
            .then(response => {
                setTopper(response.data);
            })
            .catch(error => {
                console.log(error);
            });

    }, []);

    return (
        <div className="container mt-4">

            <div className="row">

                <div className="col-md-6">
                    <div className="card text-center">
                        <div className="card-body">
                            <h4>Total Students</h4>
                            <h2>{count}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="card text-center">
                        <div className="card-body">
                            <h4>Topper</h4>
                            <h2>{topper.name}</h2>
                            <p>Total: {topper.total}</p>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    );
}

export default Dashboard;