const express = require("express");
const User = require("../database/user");
const {jwtAuthMiddleware,generateToken} = require("./jwt");

const router = express.Router();

router.post("/login", async (req, res) => {
  const { auth0Id,email,username} = req.body;
  
  try {
    // Check if email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ 
        message: "Email already registered",
        error: "An account with this email already exists. Please login instead."
      });
    }

    const newUser = new User({
        auth0Id,
        email,
        username
    });

    const response = await newUser.save();
    
    const token = generateToken({auth0Id: response.auth0Id, email: response.email, username: response.username });
    // console.log(token);
    

    res.status(201).json({
      token,
      user: {
        auth0Id: response.auth0Id,
        email: response.email,
        username: response.username,
      }
    });
    
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: "Error registering user", error: error.message });
  }
});

module.exports = router;

