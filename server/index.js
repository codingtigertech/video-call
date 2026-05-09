const express = require("express");
const connectDB = require("./db");
const cors = require("cors");
const router = require("./routes");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api", router);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found !",
  });
});

app.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error.",
  });
});

const startServer = async () => {
  try {
    await connectDB();

    const port = process.env.PORT || 5000;
    app.listen(port, () => {
      console.log(`Server is listening on PORT : ${port}`);
    });
  } catch (error) {
    console.log(`Failed to Start the Server : ${error.message}`);
    process.exit(1);
  }
};

startServer();
