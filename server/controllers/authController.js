import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


// Register

export const Registration = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    if (!req.body) {
      return res.status(400).json({
        success: false,
        message: "req.body is undefined",
      });
    }
    
   
    const { email, password } = req.body;

    // check email
    const isEmailExist = await User.findOne({ email });
    if (isEmailExist) {
      return res.status(400).json({
        message: "Email already exists",
      });
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create User

    const isDataAdded = await User.create({
      ...req.body,
      password: hashedPassword,
    });

   

    if (!isDataAdded) {
      return res.status(400).json({
        message: "Failed to register user",
      });
    }

    return res.status(201).json({
      success: true,
      message: "User Register Succesfully",
      user: {
        id: isDataAdded._id,
        username: isDataAdded.username,
        email: isDataAdded.email,
        
      },
    });
  } catch (error) {
    console.error("error registration", error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
// Login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password",
      });
    }
    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      },
    );

    console.log(isMatch);
    // res.json(user);
    console.log(email);
    console.log(password);

    res.status(200).json({
      success: true,
      message: "Login successfully",
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        image: user.image,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const googleLogin = async (req, res) => {};
