// src/api.js

// Fetch users from localStorage or fallback to default API
export const fetchUsers = async () => {
  const stored = localStorage.getItem("users");
  if (stored) return JSON.parse(stored);

  // Fallback to initial API (jsonplaceholder)
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const data = await res.json();

  // Ensure ids are numeric and sequential
  const formatted = data.map((user, index) => ({
    id: index + 1,
    name: user.name,
    email: user.email,
    company: { name: user.company?.name || "" },
  }));

  localStorage.setItem("users", JSON.stringify(formatted));
  return formatted;
};

// Add new user with incremental ID
export const createUser = async (user) => {
  const stored = JSON.parse(localStorage.getItem("users") || "[]");
  const maxId = stored.length > 0 ? Math.max(...stored.map(u => u.id)) : 0;
  const newUser = { ...user, id: maxId + 1 };
  const updated = [...stored, newUser];
  localStorage.setItem("users", JSON.stringify(updated));
  return newUser;
};

// Update user in localStorage
export const updateUser = async (id, user) => {
  const stored = JSON.parse(localStorage.getItem("users") || "[]");
  const updated = stored.map((u) => (u.id === id ? { ...u, ...user } : u));
  localStorage.setItem("users", JSON.stringify(updated));
  return updated.find((u) => u.id === id);
};

// Delete user from localStorage
export const deleteUser = async (id) => {
  const stored = JSON.parse(localStorage.getItem("users") || "[]");
  const updated = stored.filter((u) => u.id !== id);
  localStorage.setItem("users", JSON.stringify(updated));
  return id;
};
