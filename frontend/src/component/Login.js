import React, { useEffect } from "react";
import { useAuth0 } from "@auth0/auth0-react";

const Login = () => {
  const { user, loginWithRedirect, isAuthenticated, logout, getAccessTokenSilently } = useAuth0();
  // console.log(user);
  // Send user data to backend after login
  useEffect(() => {
    const sendUserToBackend = async () => {
      if (isAuthenticated && user) {
        try {
          // Get Auth0 token (optional, if you secured backend with Auth0)
          const token = await getAccessTokenSilently();

          // Send user info to backend
          await fetch(`${process.env.REACT_APP_BACKEND_URL}/auth/login`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${token}` // optional if backend expects Auth0 JWT
            },
            body: JSON.stringify({
              auth0Id: user.sub,
              email: user.email,
              username: user.name, // optional field
            })
          });

          // const data = await response.json();
          // console.log("Backend response:", data);

        } catch (err) {
          console.error("Error sending user to backend:", err);
        }
      }
    };

    sendUserToBackend();
  }, [isAuthenticated, user, getAccessTokenSilently]);

  return (
    <div className="p-4">
      {isAuthenticated && <h3 className="text-lg font-bold">Hello {user.name}</h3>}

      {isAuthenticated ? (
        <button
          className="bg-red-500 text-white px-4 py-2 rounded"
          onClick={() => logout({ returnTo: window.location.origin })}
        >
          Logout
        </button>
      ) : (
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded"
          onClick={() => loginWithRedirect()}
        >
          Login
        </button>
      )}
    </div>
  );
};

export default Login;
