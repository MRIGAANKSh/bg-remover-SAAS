import jwt from 'jsonwebtoken';

const authUser = async (req, res, next) => {
  try {
    const { token } = req.headers;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not authorized. Please login again."
      });
    }

    const token_decode = jwt.decode(token);

    // Ensure req.body is defined
    req.body = req.body || {};
    req.body.clerkId = token_decode?.clerkId;

    next();
  } catch (error) {
    console.error("Auth Middleware Error:", error.message);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export default authUser;
