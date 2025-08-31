import { useEffect, useState } from "react";
import api from "../api";

export default function Dashboard() {
  const [patients, setPatients] = useState([]);
  const [newPatient, setNewPatient] = useState({ name: "", age: "" });

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const res = await api.get("/api/patients");
      setPatients(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addPatient = async (e) => {
    e.preventDefault();
    try {
      await api.post("/api/patients", newPatient);
      fetchPatients();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Patients</h2>
      <ul>
        {patients.map((p) => (
          <li key={p._id}>{p.name} - {p.age}</li>
        ))}
      </ul>

      <form onSubmit={addPatient}>
        <input
          placeholder="Name"
          value={newPatient.name}
          onChange={(e) => setNewPatient({ ...newPatient, name: e.target.value })}
        />
        <input
          placeholder="Age"
          value={newPatient.age}
          onChange={(e) => setNewPatient({ ...newPatient, age: e.target.value })}
        />
        <button type="submit">Add Patient</button>
      </form>
    </div>
  );
}
