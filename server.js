import "dotenv/config";
import app from "./app";
import connectDB from "./config/db";

connectDB()
  .then(() => {
    app.listen(process.env.PORT, (err) => {
      if (err) {
        console.log("Error occured while starting the server:", err);
        process.exit(1);
      }
      console.log("Server started on port:", process.env.PORT);
    });
  })
  .catch((err) => {
    console.log("Error occured while connecting to the database:", err);
    process.exit(1);
  });
