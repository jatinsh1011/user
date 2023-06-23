import React from 'react';

const UserCard = ({ user, deleteUser, editUser }) => {
  const handleDelete = () => {
    deleteUser(user.id);
  };

  const handleEdit = () => {
    editUser(user.id);
  };

  return (
    <div className="user-card">
      <h3>{user.name}</h3>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
      <button className="delete-button" onClick={handleDelete}>
        Delete
      </button>
      <button className="edit-button" onClick={handleEdit}>
        Edit
      </button>
    </div>
  );
};

export default UserCard;
