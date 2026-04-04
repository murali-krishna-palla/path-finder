const authService = require("../services/authService");
const jwt = require("jsonwebtoken");



// SIGNUP
const signup = async (req, res) => {
  try {

   

    const { name, email, password } = req.body;

    await authService.signup(name, email, password);

    res.json({
      success: true,
      message: "User registered successfully"
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};


// LOGIN
const login = async (req, res) => {
  try {

    const { email, password } = req.body;

    const { user, token } =
      await authService.login(email, password);

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


// GOOGLE CALLBACK
const googleCallback = async (req, res) => {
  try {

    const user = req.user;

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || "secretkey",
      { expiresIn: "7d" }
    );

    // Use environment variable or fallback to localhost:3000
    const frontendURL = process.env.FRONTEND_URL || "http://localhost:3000";
    
    res.redirect(
      `${frontendURL}/auth/google/callback?token=${token}&user=${encodeURIComponent(JSON.stringify({
        id: user._id,
        name: user.name,
        email: user.email
      }))}`
    );

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// FORGOT PASSWORD
const forgotPassword = async (req, res) => {
  try {

    await authService.forgotPassword(req.body.email);

    res.json({ message: "Reset link sent" });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


// RESET PASSWORD
const resetPassword = async (req, res) => {
  try {

    await authService.resetPassword(
      req.params.token,
      req.body.password
    );

    res.json({ message: "Password reset successful" });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// CHANGE PASSWORD
const changePassword = async (req, res) => {
  try {
    const userId = req.user?.id || req.body.userId;
    const { currentPassword, newPassword } = req.body;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    await authService.changePassword(userId, currentPassword, newPassword);

    res.json({ message: "Password changed successfully" });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  signup,
  login,
  googleCallback,
  forgotPassword,
  resetPassword,
  changePassword
};