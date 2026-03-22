import React from "react";

const Welcome = ({ user }) => {
  return (
    <div>
      <h2>Welcome, {user.fullName}!</h2>
      <p>Your username: {user.username}</p>
      <p>Your email: {user.email}</p>
    </div>
  );
};

export default Welcome;