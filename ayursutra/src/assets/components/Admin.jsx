import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

const App = () => {
  const [patients, setPatients] = useState([
    { id: 1, name: "John Doe", date: "2025-09-01", slot: 1 },
    { id: 2, name: "Jane Smith", date: "2025-09-01", slot: 2 },
    { id: 3, name: "Alice Johnson", date: "2025-09-02", slot: 1 },
  ]);

  const [search, setSearch] = useState({ name: "" });
  const [newPatient, setNewPatient] = useState({ name: "", date: "", slot: "" });

  const addPatient = () => {
    if (!newPatient.name || !newPatient.date || !newPatient.slot) {
      alert("Please fill all fields");
      return;
    }
    setPatients([...patients, { id: Date.now(), ...newPatient, slot: Number(newPatient.slot) }]);
    setNewPatient({ name: "", date: "", slot: "" });
  };

  const editPatient = (id) => {
    const patient = patients.find(p => p.id === id);
    const newName = prompt("Enter new name:", patient.name);
    if (newName) setPatients(patients.map(p => p.id === id ? { ...p, name: newName } : p));
  };

  const deletePatient = (id) => {
    if (window.confirm("Are you sure you want to delete this patient?")) {
      setPatients(patients.filter(p => p.id !== id));
    }
  };

  const filteredPatients = patients.filter(p => p.name.toLowerCase().includes(search.name.toLowerCase()));

  const countPerDay = {};
  const slotsPerDay = {};
  patients.forEach(p => {
    countPerDay[p.date] = (countPerDay[p.date] || 0) + 1;
    slotsPerDay[p.date] = (slotsPerDay[p.date] || 0) + p.slot;
  });
  const chartData = Object.keys(countPerDay).map(date => ({
    date,
    patients: countPerDay[date],
    slots: slotsPerDay[date]
  }));

  // Dynamic card style
  const dynamicCard = {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "20px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    transition: "all 0.3s ease",
    cursor: "default"
  };

  const dynamicCardHover = {
    transform: "scale(1.02)",
    boxShadow: "0 8px 20px rgba(0,0,0,0.15)"
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", minHeight: "100vh", display: "flex", background: "#e6f0e8" }}>
      {/* Sidebar */}
      <div
        style={{
          width: "240px",
          padding: "20px",
          background: "rgba(185, 234, 199, 0.85)",
          backgroundImage: "url('https://images.pexels.com/photos/3759657/pexels-photo-3759657.jpeg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backdropFilter: "blur(8px)",
          color: "#fff",
          display: "flex",
          flexDirection: "column",
          borderRadius: "12px",
          boxShadow: "2px 4px 12px rgba(0,0,0,0.2)",
          transition: "transform 0.5s ease",
          overflow: "hidden",
          position: "relative"
        }}
        onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
        onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
      >
        <h2 style={{ marginBottom: "30px", fontWeight: "bold", textShadow: "1px 1px 4px rgba(0,0,0,0.6)" }}>Admin Panel</h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li style={{ margin: "15px 0", cursor: "pointer", padding: "10px", borderRadius: "8px", transition: "all 0.2s ease", fontWeight: "500" }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(63,124,87,0.7)"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}>Patients</li>
          <li style={{ margin: "15px 0", cursor: "pointer", padding: "10px", borderRadius: "8px", transition: "all 0.2s ease", fontWeight: "500" }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(63,124,87,0.7)"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}>Reports</li>
        </ul>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: "20px" }}>
        {/* Header */}
        <div style={{
          ...dynamicCard,
          background: "linear-gradient(to right, #d5eac9, #b6ddb1)",
          color: "#3f7c57",
          marginBottom: "20px"
        }}
          onMouseEnter={e => Object.assign(e.currentTarget.style, dynamicCardHover)}
          onMouseLeave={e => Object.assign(e.currentTarget.style, { transform: "scale(1)", boxShadow: "0 4px 8px rgba(0,0,0,0.1)" })}
        >
          <h1>Patient Management</h1>
        </div>

        {/* Add Patient Form */}
        <div style={dynamicCard}
          onMouseEnter={e => Object.assign(e.currentTarget.style, dynamicCardHover)}
          onMouseLeave={e => Object.assign(e.currentTarget.style, { transform: "scale(1)", boxShadow: "0 4px 8px rgba(0,0,0,0.1)" })}
        >
          <h2 style={{ color: "#3f7c57" }}>Add New Patient</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "10px" }}>
            <input type="text" placeholder="Name" value={newPatient.name} onChange={e => setNewPatient({ ...newPatient, name: e.target.value })}
              style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc", flex: 1 }} />
            <input type="date" placeholder="Date" value={newPatient.date} onChange={e => setNewPatient({ ...newPatient, date: e.target.value })}
              style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }} />
            <input type="number" placeholder="Slot Count" value={newPatient.slot} onChange={e => setNewPatient({ ...newPatient, slot: e.target.value })}
              style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc", width: "100px" }} />
            <button onClick={addPatient} style={{ padding: "8px 16px", background: "#3f7c57", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}>Add</button>
          </div>
        </div>

        {/* Search Filter */}
        <div style={dynamicCard}
          onMouseEnter={e => Object.assign(e.currentTarget.style, dynamicCardHover)}
          onMouseLeave={e => Object.assign(e.currentTarget.style, { transform: "scale(1)", boxShadow: "0 4px 8px rgba(0,0,0,0.1)" })}
        >
          <h2 style={{ color: "#3f7c57" }}>Search Patients</h2>
          <input type="text" placeholder="Search by name" value={search.name} onChange={e => setSearch({ name: e.target.value })}
            style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc", width: "100%", marginTop: "10px" }} />
        </div>

        {/* Patient List */}
        <div style={dynamicCard}
          onMouseEnter={e => Object.assign(e.currentTarget.style, dynamicCardHover)}
          onMouseLeave={e => Object.assign(e.currentTarget.style, { transform: "scale(1)", boxShadow: "0 4px 8px rgba(0,0,0,0.1)" })}
        >
          <h2 style={{ color: "#3f7c57" }}>Registered Patients</h2>
          <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "10px" }}>
            <thead>
              <tr>
                <th style={{ borderBottom: "1px solid #ccc", padding: "10px", textAlign: "left" }}>Name</th>
                <th style={{ borderBottom: "1px solid #ccc", padding: "10px", textAlign: "left" }}>Date</th>
                <th style={{ borderBottom: "1px solid #ccc", padding: "10px", textAlign: "left" }}>Slots</th>
                <th style={{ borderBottom: "1px solid #ccc", padding: "10px", textAlign: "left" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map(p => (
                <tr key={p.id}>
                  <td style={{ padding: "10px" }}>{p.name}</td>
                  <td style={{ padding: "10px" }}>{p.date}</td>
                  <td style={{ padding: "10px" }}>{p.slot}</td>
                  <td style={{ padding: "10px" }}>
                    <button onClick={() => editPatient(p.id)} style={{ marginRight: "10px", padding: "5px 10px", background: "#3f7c57", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}>Edit</button>
                    <button onClick={() => deletePatient(p.id)} style={{ padding: "5px 10px", background: "#d9534f", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}>Delete</button>
                  </td>
                </tr>
              ))}
              {filteredPatients.length === 0 && (<tr><td colSpan="4" style={{ padding: "10px", textAlign: "center", color: "#888" }}>No patients found</td></tr>)}
            </tbody>
          </table>
        </div>

        {/* Graph Section */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
          <div style={dynamicCard}
            onMouseEnter={e => Object.assign(e.currentTarget.style, dynamicCardHover)}
            onMouseLeave={e => Object.assign(e.currentTarget.style, { transform: "scale(1)", boxShadow: "0 4px 8px rgba(0,0,0,0.1)" })}
          >
            <h2 style={{ color: "#3f7c57" }}>Patient Count per Day</h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="patients" fill="#3f7c57" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div style={dynamicCard}
            onMouseEnter={e => Object.assign(e.currentTarget.style, dynamicCardHover)}
            onMouseLeave={e => Object.assign(e.currentTarget.style, { transform: "scale(1)", boxShadow: "0 4px 8px rgba(0,0,0,0.1)" })}
          >
            <h2 style={{ color: "#3f7c57" }}>Slots Count per Day</h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="slots" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
