import jwt from "jsonwebtoken";

// function generateSessionToken(payload) {
//   return jwt.sign({ payload }, process.env.JWT_SECRET_KEY, {
//     expiresIn: process.env.JWT_EXPIRY_TIME,
//   });
// }

function gemerateJWTToken(payload) {
  return jwt.sign({ payload }, process.env.JWT_SECRET_KEY, {
    expiresIn: process.env.JWT_EXPIRY_TIME,
  });
}

export default gemerateJWTToken;
// export default generateSessionToken;
