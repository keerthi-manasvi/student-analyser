import jwt from "jsonwebtoken";

const secret = process.env.JWT_SECRET;

// Sign a new token
export function signToken(payload) {
  return jwt.sign(payload, secret, { expiresIn: "1h" });
}

// Verify an existing token
export function verifyToken(token) {
  try {
    return jwt.verify(token, secret);
  } catch (err) {
    return null;
  }
}
