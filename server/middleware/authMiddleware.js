import jwt from "jsonwebtoken";

const authMiddleware = async (req, res, next) => {
  try {

    console.log("Authorization Header:", req.headers.authorization);

    const token = req.headers.authorization?.split(" ")[1];

    console.log("Token:", token);

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    console.log("Decoded:", decoded);

    req.user = decoded;

    next();

  } catch (error) {

    console.log(error);

    res.status(401).json({
      success: false,
      message: error.message,
    });

  }
};
export default authMiddleware
