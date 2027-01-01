import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";

const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        message: "All fields are required!",
      });
    }

    // check if user exists already

    const normalizedUsername = username.trim().toLowerCase();
    const normalizedEmail = email.trim().toLowerCase();
    const existing = await User.findOne({
      $or: [{ username: normalizedUsername }, { email: normalizedEmail }],
    });

    if (existing) {
      return res.status(409).json({
        message: "Username or email already exists!",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    // create user

    const user = await User.create({
      username: normalizedUsername,
      email: normalizedEmail,
      password: hashedPassword,
      loggedIn: false,
    });

    return res.status(201).json({
      message: "User registered successfully!",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Registration error:", error);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: "Validation failed",
        error: error.message,
      });
    }

    if (error.code === 11000) {
      return res.status(409).json({
        message: "Username or email already exists!",
      });
    }

    return res.status(500).json({
      message: "Internal server error!",
    });
  }
};

export { registerUser };
