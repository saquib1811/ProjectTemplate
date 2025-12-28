const express = require("express");
const userRoutes = require("./routes/user.routes");
const errorHandler = require("./middleware/error.middleware");

const app = express();

app.use(express.json());

// routes
app.use("/api/users", userRoutes);

// error middleware (ALWAYS LAST)
app.use(errorHandler);

module.exports = app;
