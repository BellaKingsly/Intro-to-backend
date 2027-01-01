import dotenv from "dotenv";
import connectDB from "./config/database.js";
import app from "./app.js";

dotenv.config({
  path: "./.env",
});

const startServer = async () => {
  try {
    console.log("MONGODB_URI:", process.env.MONGODB_URI);

    await connectDB();

    // const PORT = process.env.PORT || 4000;

    app.on("error", (error) => {
      console.log("ERROR", error);
      throw error;
    });

    app.listen(process.env.PORT || 8000, () => {
      console.log(`Server is running on port :
            ${process.env.PORT}`);
    });

    // app.listen(PORT || process.env.PORT || 8000, () => {
    //   console.log(
    //     `Server is running at http://localhost:${PORT || process.env.PORT || 8000}`,
    //   );
    // });
  } catch (error) {
    console.error("MongoDB connection failed!!", err);
    throw error;
  }
};
// Start the server
startServer();
