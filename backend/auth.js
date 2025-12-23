import jwt from "jsonwebtoken";

export const accessTokenSecret = "youraccesstokensecret";
export const refreshTokenSecret = "yourrefreshtokensecrethere";

export const authenticateJWT = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (authHeader) {
    const token = authHeader.split(" ")[1];

    jwt.verify(token, accessTokenSecret, (err, user) => {
      if (err) {
        return res.status(403).json({ message: "token no es valido" });
      }

      res.locals.user = user;
      next();
    });
  } else {
    res.status(401).json({ message: "Acceso denegado" });
  }
};