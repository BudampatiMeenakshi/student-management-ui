import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
function AddStudent({
    editingStudent,
    setEditingStudent
}) {
    const [student, setStudent] = useState({
        name: "",
        rollNo: "",
        branch: "",
        subject1: "",
        subject2: "",
        subject3: ""
    });
    useEffect(() => {

    if(editingStudent){

        setStudent({
            name: editingStudent.name,
            rollNo: editingStudent.rollNo,
            branch: editingStudent.branch,
            subject1: editingStudent.subject1,
            subject2: editingStudent.subject2,
            subject3: editingStudent.subject3
        });

    }

}, [editingStudent]);

    const handleChange = (e) => {
        setStudent({
            ...student,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {

    e.preventDefault();

    if(editingStudent){

        axios.put(
            `http://localhost:8081/students/${editingStudent.id}`,
            student
        )
        .then(() => {

            toast.success("Student Updated Successfully");

            setEditingStudent(null);
setStudent({
    name: "",
    rollNo: "",
    branch: "",
    subject1: "",
    subject2: "",
    subject3: ""
});
        })
        .catch(error => {
            console.log(error);
        });

    }

    else{

        axios.post(
            "http://localhost:8081/students",
            student
        )
        .then(() => {

            toast.success("Student Added Successfully");

        })
        .catch(error => {
            console.log(error);
        });

    }

};

    return (
        <div className="card-form">

            <h2>Add Student</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    value={student.name}
                    placeholder="Name"
                    className="form-control mb-2"
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="rollNo"
                    value={student.rollNo}
                    placeholder="Roll Number"
                    className="form-control mb-2"
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="branch"
                    value={student.branch}
                    placeholder="Branch"
                    className="form-control mb-2"
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="subject1"
                    value={student.subject1}
                    placeholder="Subject 1"
                    className="form-control mb-2"
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="subject2"
                    value={student.subject2}
                    placeholder="Subject 2"
                    className="form-control mb-2"
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="subject3"
                    value={student.subject3}
                    placeholder="Subject 3"
                    className="form-control mb-2"
                    onChange={handleChange}
                />

                <button className="btn btn-primary">

    {
        editingStudent
        ? "Update Student"
        : "Save Student"
    }

</button>

            </form>

        </div>
    );
}

export default AddStudent;