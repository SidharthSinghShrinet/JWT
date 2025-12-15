const error = (err, req, res, next) => {
  if (err.name === "ValidationError") {
    err.status = 400;
    err.message = Object.values(err.errors)
      .map((err) => err.message)
      .join(", ");
  }
  if (err.code === 11000) {
    err.status = 409;
    let field = Object.entries(err.errorResponse.keyValue);
    err.message = `Provided ${field} is already in use.`;
  }

  if (err.name === "CastError") {
    err.message = "Invalid ID Format, please check the ID you provided.";
    err.status = 400;
  }

  if (err.name === "JsonWebTokenError") {
    err.message = "Invalid Token, please login again.";
    err.status = 401;
  }
  err.message = err.message || "Internal Server Error";
  err.statusCode = err.statusCode || 500;
  res.status(err.statusCode).json({
    success: false,
    message: err.message,
    errObj: err,
  });
};

export default error;
