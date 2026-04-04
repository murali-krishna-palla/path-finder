const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const userRepo = require("../repositories/userRepository");
const transporter = require("../config/email");


// ==========================
// SIGNUP
// ==========================
const signup = async (name, email, password) => {

  const existingUser = await userRepo.findByEmail(email);

  if (existingUser) throw new Error("User already exists");

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await userRepo.createUser({
    name,
    email,
    password: hashedPassword
  });

  return user;
};


// ==========================
// LOGIN
// ==========================
const login = async (email, password) => {

  const user = await userRepo.findByEmail(email);

  if (!user) throw new Error("User not found");

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) throw new Error("Invalid credentials");

  const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET || "secretkey",
    { expiresIn: "1d" }
  );

  return { user, token };
};


// ==========================
// GOOGLE LOGIN
// ==========================
const googleLogin = async (profile) => {

  let user = await userRepo.findByProvider(profile.id);

  if (!user) {

    user = await userRepo.findByEmail(profile.emails[0].value);

    if (!user) {
      user = await userRepo.createUser({
        name: profile.displayName,
        email: profile.emails[0].value,
        provider: "google",
        providerId: profile.id,
        isVerified: true
      });
    }
  }

  return user;
};


// ==========================
// FORGOT PASSWORD
// ==========================
const forgotPassword = async (email) => {

  const user = await userRepo.findByEmail(email);

  if (!user) throw new Error("User not found");

  const resetToken = crypto.randomBytes(32).toString("hex");

  user.resetPasswordToken = resetToken;
  user.resetPasswordExpire = Date.now() + 15 * 60 * 1000;

  await user.save();

  const resetURL =
    `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

  await transporter.sendMail({
    to: user.email,
    subject: "Password Reset",
    html: `<a href="${resetURL}">Reset Password</a>`
  });

  return true;
};


// ==========================
// RESET PASSWORD
// ==========================
const resetPassword = async (token, password) => {

  const user = await userRepo.findByResetToken(token);

  if (!user) throw new Error("Invalid or expired token");

  const hashedPassword = await bcrypt.hash(password, 10);

  user.password = hashedPassword;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;

  await user.save();

  return true;
};

module.exports = {
  signup,
  login,
  googleLogin,
  forgotPassword,
  resetPassword
};