import app from "./app.js";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

dotenv.config();
connectDB();

app.listen(3001, () => {
    console.log("Server is running in port 3001");
});
