const VALID_CATEGORIES = ["Math", "English", "Biology"];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateCreateAssignment = (req, res, next) => {
  const { title, content, category, email } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }

  if (!content) {
    return res.status(400).json({ message: "Content is required" });
  }

  if (!category) {
    return res.status(400).json({ message: "Category is required" });
  }

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  if (!EMAIL_REGEX.test(email)) {
    return res.status(400).json({ message: "Email format is invalid" });
  }

  if (!VALID_CATEGORIES.includes(category)) {
    return res.status(400).json({
      message: "Category must be one of: Math, English, Biology",
    });
  }

  if (content.length < 500 || content.length > 1000) {
    return res.status(400).json({
      message: "Content must be between 500 and 1000 characters",
    });
  }

  next();
};
