const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ===============================
// Register User
// ===============================

const registerUser = async (req, res) => {
  console.log("Login API Hit");
  try {
    const { name, email, password } = req.body;

    // Check if all fields are filled
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Please fill all fields.",
      });
    }

    // Check if email already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists.",
      });
    }

    // Encrypt password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      message: "Registration Successful",
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ===============================
// Login User
// ===============================

const loginUser = async (req, res) => {
  console.log("LOGIN ROUTE HIT");
  try {
    console.log("========== LOGIN START ==========");
    console.log("Request Body:", req.body);
    console.log("JWT_SECRET:", process.env.JWT_SECRET);

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    console.log("User Found:", !!user);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const match = await bcrypt.compare(password, user.password);

    console.log("Password Match:", match);

    if (!match) {
      return res.status(401).json({
        message: "Incorrect Password",
      });
    }

    console.log("Creating Token...");

    const token = jwt.sign(
      {
        id: user._id,
      },
      "mysecret123",
      {
        expiresIn: "7d",
      },
    );

    console.log("Token Created Successfully");

    return res.status(200).json({
      message: "Login Successful",
      token,
      user,
    });
  } catch (err) {
    console.log("LOGIN ERROR:");
    console.log(err);

    return res.status(500).json({
      message: err.message,
    });
  }
};

module.exports = {
  registerUser,

  loginUser,
};
