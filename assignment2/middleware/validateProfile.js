const AppError = require("../utils/AppError");


function validateProfile(req, res, next) {
  const { name, email, title, bio } = req.body;

  const missingFields = [];
  if (!name || typeof name !== "string" || !name.trim()) missingFields.push("name");
  if (!email || typeof email !== "string" || !email.trim()) missingFields.push("email");
  if (!title || typeof title !== "string" || !title.trim()) missingFields.push("title");
  if (!bio || typeof bio !== "string" || !bio.trim()) missingFields.push("bio");

  if (missingFields.length > 0) {
    return next(
      new AppError(
        `Missing or invalid required field(s): ${missingFields.join(", ")}`,
        400
      )
    );
  }

  // Basic email format check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return next(new AppError("Invalid email format", 400));
  }

  next();
}

module.exports = validateProfile;
