import jwt from "jsonwebtoken";
import User from "../models/userModel.js";

const protect = async (req, res, next) => {
  try {
    let token;

    if (req.headers.authorization?.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      res.status(401);
      throw new Error("Not authorized, no token provided");
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select("-password");

    if (!req.user) {
      res.status(401);
      throw new Error("Not authorized, user not found");
    }

    next();
  } catch (error) {
    if (error.name === "JsonWebTokenError") {
      res.status(401);
      error.message = "Not authorized, invalid token";
    }
    if (error.name === "TokenExpiredError") {
      res.status(401);
      error.message = "Not authorized, token expired";
    }
    next(error);
  }
};

const adminOnly = (req, res, next) => {
  if (req.user?.role === "admin") {
    next();
  } else {
    res.status(403);
    next(new Error("Not authorized, admin access only"));
  }
};

export { protect, adminOnly };