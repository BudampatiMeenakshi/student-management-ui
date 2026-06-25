import { useState } from "react";
import AddStudent from "./components/AddStudent";
import StudentList from "./components/StudentList";
import Dashboard from "./components/Dashboard";
import "./App.css";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
function App() {

  const [editingStudent, setEditingStudent] = useState(null);
const [loggedIn,setLoggedIn] = useState(
    localStorage.getItem("loggedIn") === "true"
);
if(!loggedIn){
   return (
      <Login
         onLogin={()=>setLoggedIn(true)}
      />
   );
}
  return (
  <div>

    <Navbar />

    <Dashboard />

    <AddStudent
      editingStudent={editingStudent}
      setEditingStudent={setEditingStudent}
    />

    <StudentList
      setEditingStudent={setEditingStudent}
    />

  </div>
);
}

export default App;