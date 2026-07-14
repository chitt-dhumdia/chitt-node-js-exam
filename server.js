import express from "express";
import "dotenv/config";
import db from "./configs/db.js";
import bodyParser from "body-parser";
import userRouter from "./routes/user.route.js";

const app = express();
const PORT = process.env.PORT || 3000;
db()

app.use(express.json())

app.get("/", (req, res) => {
  res.json({ message: "Server is running!" });
});

app.use('/api/user',userRouter);

app.listen(PORT, (err) => {
  if(err){
    console.error("Error starting server:", err);
  }else{
    console.log(`Server is running on port ${PORT}`);
    console.log(`http://localhost:${PORT}`);
  }
});