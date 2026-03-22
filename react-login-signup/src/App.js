
import React, { useState } from "react";
import SignUp from "./components/SignUp";
import Login from "./components/Login";
import Welcome from "./components/Welcome";
import "./App.css"; // optional, keep your styling

function App() {
  // All signed-up users are stored here
  const [users, setUsers] = useState([]);

  // Currently logged-in user
  const [loggedInUser, setLoggedInUser] = useState(null);

  // Function to handle new user signup.
  const handleSignUp = (user) => {
    setUsers([...users, user]); // add new user to users array

  };

  // Function to handle login
  const handleLogin = (user) => {
    setLoggedInUser(user); // mark this user as logged in
  };

  return (
    <div className="App" style={{ padding: "20px" }}>
      {!loggedInUser ? (
        <>
          <SignUp onSignUp={handleSignUp} />
          <hr />
          <Login users={users} onLogin={handleLogin} />
        </>
      ) : (
        <Welcome user={loggedInUser} />
      )}
    </div>
  );
}

export default App;
