import { Request, Response, NextFunction } from "express";

const authenticator = (req: Request, res: Response, next: NextFunction) => {
  const apiKey = req.headers 
  if (apiKey) {
    // LOGIC FOR AUTHENTICATION
    next();
  } else {
    res.sendStatus(401); // ✅ Correct way
  }
};

export default authenticator;
