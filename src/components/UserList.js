import React from "react";

function UserList({ users, onEdit, onDelete }) {
  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>First Name</th>
          <th>Last Name</th>
          <th>Email</th>
          <th>Department</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.map((u) => (
          <tr key={u.id}>
            <td>{u.id}</td>
            <td>{u.name.split(" ")[0]}</td>
            <td>{u.name.split(" ")[1] || ""}</td>
            <td>{u.email}</td>
            <td>{u.company?.name}</td>
            <td>
              <button className="edit" onClick={() => onEdit(u)}>
                Edit
              </button>
              <button className="delete" onClick={() => onDelete(u.id)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default UserList;
