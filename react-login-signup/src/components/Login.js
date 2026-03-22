import React, { useState } from "react";

const Login = ({ users, onLogin }) => {
  const [input, setInput] = useState({ username: "", phone: "", email: "", password: "" });

  const handleChange = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Find user by username, phone, or email
    const user = users.find(
      (u) =>
        (u.username === input.username ||
         u.phone === input.phone ||
         u.email === input.email) &&
        u.password === input.password
    );
    if (user) {
      console.log("Login Successful!", user);
      onLogin(user);
    } else {
      alert("Invalid credentials!");
    }
    // Clear form
    setInput({ username: "", phone: "", email: "", password: "" });
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input name="username" placeholder="Username" value={input.username} onChange={handleChange} /><br />
        <input name="phone" placeholder="Phone Number" value={input.phone} onChange={handleChange} /><br />
        <input name="email" placeholder="Email" value={input.email} onChange={handleChange} /><br />
        <input type="password" name="password" placeholder="Password" value={input.password} onChange={handleChange} required /><br />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;