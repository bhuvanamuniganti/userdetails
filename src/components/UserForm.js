import React, { useState, useEffect } from "react";

function UserForm({ selectedUser, onSave }) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
  });

  useEffect(() => {
    if (selectedUser) {
      const [first, last] = selectedUser.name.split(" ");
      setFormData({
        firstName: first || "",
        lastName: last || "",
        email: selectedUser.email || "",
        department: selectedUser.company?.name || "",
      });
    } else {
      setFormData({ firstName: "", lastName: "", email: "", department: "" });
    }
  }, [selectedUser]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const userData = {
      name: formData.firstName + " " + formData.lastName,
      email: formData.email,
      company: { name: formData.department },
    };
    onSave(userData);
    setFormData({ firstName: "", lastName: "", email: "", department: "" });
  };

  return (
    <form onSubmit={handleSubmit} style={{ margin: "20px 0" }}>
      <input
        name="firstName"
        placeholder="First Name"
        value={formData.firstName}
        onChange={handleChange}
        required
      />
      <input
        name="lastName"
        placeholder="Last Name"
        value={formData.lastName}
        onChange={handleChange}
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />
      <input
        name="department"
        placeholder="Department"
        value={formData.department}
        onChange={handleChange}
        required
      />
      <button type="submit" style = {{backgroundColor:"darkgreen", color : "white"}}>{selectedUser ? "Update" : "Add"} User</button>
    </form>
  );
}

export default UserForm;
