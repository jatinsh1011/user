import React, { useState } from 'react';
import AddUserForm from './AddUserForm.jsx';
import UserList from './UserList';
import EditUserForm from './EditUserForm';
import UserCard from './UserCard.jsx';
import './App.css'; // Import the CSS file

const App = () => {
  const [users, setUsers] = useState([]);
  const [editingUserId, setEditingUserId] = useState(null);

  const addUser = (user) => {
    const id = Math.floor(Math.random() * 100000);
    const newUser = { id, ...user };
    setUsers([...users, newUser]);
  };

  const updateUser = (id, updatedUser) => {
    setUsers(users.map((user) => (user.id === id ? updatedUser : user)));
    setEditingUserId(null);
  };

  const deleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  const editUser = (id) => {
    setEditingUserId(id);
  };

  return (
    <div>
      <h2>User Management Application</h2>
      <AddUserForm addUser={addUser} />
      <UserList
        users={users}
        editUser={editUser}
        deleteUser={deleteUser}
      />
      {editingUserId && (
        <EditUserForm
          user={users.find((user) => user.id === editingUserId)}
          updateUser={updateUser}
        />
      )}
    </div>
  );
};

export default App;
