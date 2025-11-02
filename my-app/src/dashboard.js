import React from "react";
import { useNavigate } from "react-router-dom";

const userLogin = "user"; //login user(simulace)

const mockLists = [
  {
    id: "1",
    name: "Nákup na víkend",
    owner: { id: "user1", name: "Jan Novák" },
    members: [
      { id: "user1", name: "Jan Novák" },
      { id: "user2", name: "Petra Dvořáková" },
      { id: "user", name: "Jan Svoboda" }
    ]
  },
  {
    id: "2",
    name: "Pracovní nákup",
    owner: { id: "user4", name: "Jan Svoboda" },
    members: [
      { id: "user", name: "Jan Svoboda" },
      { id: "user3", name: "Lukáš Procházka" }
    ]
  }
];

export default function Dashboard() {
  const navigate = useNavigate();

  const goToList = (id) => {
    navigate(`/shopping-list/${id}`, { state: { currentUserId: userLogin } });
  };

  return (
    <div style={{ maxWidth: 600, margin: "50px auto" }}>
      <h1>Dashboard</h1>
      <h2>přihlášen(simulace): {userLogin}</h2>
      <h3>Dostupné seznamy:</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {mockLists.map((list) => (
          <li key={list.id} style={{ marginBottom: 10 }}>
            <button
              style={{ padding: "6px 12px", fontSize: 16, cursor: "pointer" }}
              onClick={() => goToList(list.id)}
            >
              {list.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
