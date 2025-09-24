import React, { useEffect, useState } from "react";
import { fetchUsers, createUser, updateUser, deleteUser } from "./api";
import UserList from "./components/UserList";
import UserForm from "./components/UserForm";
import "./App.css";

export default function App() {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);

  // Load users and preserve locally added users
  const loadUsers = async () => {
    const data = await fetchUsers();
    setUsers((prevUsers) => {
      // Keep users that exist locally but not in fetched data
      const newUsers = prevUsers.filter(u => !data.some(d => d.id === u.id));
      return [...data, ...newUsers];
    });
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleAddUser = async (userData) => {
    const newUser = await createUser(userData);
    setUsers([...users, newUser]);
  };

  const handleUpdateUser = async (userData) => {
    const updated = await updateUser(editingUser.id, userData);
    setUsers(users.map((u) => (u.id === updated.id ? updated : u)));
    setEditingUser(null);
  };

  const handleDeleteUser = async (id) => {
    await deleteUser(id);
    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>User Management Dashboard</h1>

      <UserForm
        selectedUser={editingUser}
        onSave={(userData) => {
          editingUser ? handleUpdateUser(userData) : handleAddUser(userData);
        }}
      />

      <UserList
        users={users}
        onEdit={(user) => setEditingUser(user)}
        onDelete={handleDeleteUser}
      />
    </div>
  );
}
