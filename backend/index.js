require("dotenv").config();
const express = require("express");
const sequelize = require("./db");
const cors = require("cors");
const computerRouter = require("./routes/computerRoutes");

const app = express();
const PORT = process.env.PORT || 5000;
// Middleware
app.use(cors());
app.use(express.json());
app.use("/api", computerRouter);

const start = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    
    app.listen(PORT, () => {
      console.log(`Server connected: http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("yalnyslyk (DB ya-da Server):", err);
    process.exit(1); 
  }
};
start();