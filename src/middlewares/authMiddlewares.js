import jwt from "jsonwebtoken";

function isAuthenticated(req, res, next) {
  const { authorization } = req.headers;

  if (!authorization)
    return res.status(401).json({ message: "🚫 Un-Authorized 🚫" });

  try {
    const token = authorization.split(" ")[1];

    const payload = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
    req.payload = payload;
  } catch (err) {
    console.log({ err });

    res.status(401);
    if (err.name === "TokenExpiredError") {
      return res.status(500).json(err.name);
    }
    return res.status(200).json("🚫 Un-Authorized 🚫");
  }

  return next();
}

export { isAuthenticated };
