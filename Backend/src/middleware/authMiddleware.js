import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];

    jwt.verify(token, "parth_secret_key", (err, decoded) => {
  if (err) return res.status(401).json({ message: "Invalid token" });

  req.user = decoded;
  next();
});


  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};
