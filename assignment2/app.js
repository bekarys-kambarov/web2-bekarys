const express = require("express");

const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");
const AppError = require("./utils/AppError");
const profileRoutes = require("./routes/profileRoutes");

const app = express();
const PORT = 3000;
app.use(express.json()); 
app.use(logger); 

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Personal Portfolio Management System API is running.",
  });
});

app.use("/api/profiles", profileRoutes);

app.use((req, res, next) => {
  next(new AppError(`Route ${req.originalUrl} not found`, 404));
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
