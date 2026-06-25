import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
function StudentList({ setEditingStudent }) {

    const [students, setStudents] = useState([]);
    const [rollNo, setRollNo] = useState("");
    useEffect(() => {
        axios.get("http://localhost:8081/students")
            .then(response => {
                setStudents(response.data);
            })
            .catch(error => {
                console.log(error);
            });
    }, []);
const deleteStudent = (id) => {

    const confirmDelete =
        window.confirm("Are you sure you want to delete this student?");

    if(!confirmDelete){
        return;
    }

    axios.delete(`http://localhost:8081/students/${id}`)
        .then(() => {

            toast.success("Student Deleted Successfully");

            setStudents(
                students.filter(student => student.id !== id)
            );
        })
        .catch(error => {
            console.log(error);
        });
};
const editStudent = (student) => {
    setEditingStudent(student);
};
const searchStudent = () => {

    axios.get(
        `http://localhost:8081/students/rollno/${rollNo}`
    )
    .then(response => {

        setStudents([response.data]);

    })
    .catch(error => {

        alert("Student Not Found");

        console.log(error);

    });
};
    return (
        <div className="container mt-4">
            <h2>Student List</h2>
<div className="mb-3">

    <input
        type="text"
        placeholder="Enter Roll Number"
        className="form-control mb-2"
        value={rollNo}
        onChange={(e) => setRollNo(e.target.value)}
    />

    <button
        className="btn btn-success"
        onClick={searchStudent}
    >
        Search
    </button>
<button
    className="btn btn-secondary ms-2"
    onClick={() => window.location.reload()}
>
    Show All
</button>
</div>
            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Roll No</th>
                        <th>Branch</th>
                        <th>Total</th>
                        <th>Grade</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {
                        students.map(student => (
                            <tr key={student.id}>
                                <td>{student.id}</td>
                                <td>{student.name}</td>
                                <td>{student.rollNo}</td>
                                <td>{student.branch}</td>
                                <td>{student.total}</td>
                                <td>{student.grade}</td>

                                <td>
                                    <button
                                        className="btn btn-warning me-2"
                                        onClick={() => editStudent(student)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="btn btn-danger"
                                        onClick={() => deleteStudent(student.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                                
                            </tr>
                        ))
                    }
                </tbody>
            </table>

        </div>
    );
}

export default StudentList;