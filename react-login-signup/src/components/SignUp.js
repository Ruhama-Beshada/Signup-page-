import React, { useState } from "react";

const SignUp = ({ onSignUp }) => {
  // State to store all input values
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [birthdate, setBirthdate] = useState("");
  const [password, setPassword] = useState("");

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
    const userData = {
      fullName,
      username,
      phone,
      email,
      location,
      birthdate,
      password,
    };
    console.log("Sign Up Data:", userData); // Check in console
    onSignUp(userData); // Send data to parent (App)
    alert("Sign Up Successful! Now you can log in.");
    // Clear form
    setFullName(""); setUsername(""); setPhone(""); setEmail("");
    setLocation(""); setBirthdate(""); setPassword("");
  };

  return (
    <div>
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} required /><br />
        <input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required /><br />
        <input placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} required /><br />
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required /><br />
        <input placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} required /><br />
        <input type="date" placeholder="Birthdate" value={birthdate} onChange={(e) => setBirthdate(e.target.value)} required /><br />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required /><br />
        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
};

export default SignUp;