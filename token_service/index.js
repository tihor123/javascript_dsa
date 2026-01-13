import pkg from "jsonwebtoken";
const { sign, verify } = pkg;

export const generateToken = (args) => {
  const token = sign(args, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });
  return token;
};

export const verifyToken = (token) => {
  try {
    return verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return null;
  }
};
