import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export function signUserToken(user) {
  return jwt.sign(
    {
      type: "user",
      userId: user.id
    },
    env.JWT_SECRET,
    {
      expiresIn: "30d"
    }
  );
}

export function signGuestToken(member) {
  return jwt.sign(
    {
      type: "guest",
      roomId: member.roomId,
      memberId: member.id
    },
    env.JWT_SECRET,
    {
      expiresIn: env.GUEST_TOKEN_EXPIRY
    }
  );
}

export function verifyToken(token) {
  return jwt.verify(token, env.JWT_SECRET);
}