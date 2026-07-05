const sendOTPEmail = require("../utils/sendEmail");

// lưu tạm OTP (demo)
const otpStore = {};

exports.sendOTP = async (req, res) => {
  const { email } = req.body;

  const otp = Math.floor(100000 + Math.random() * 900000);

  otpStore[email] = otp;

  try {
    await sendOTPEmail(email, otp);

    res.json({
      success: true,
      message: "OTP đã gửi",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Gửi email thất bại",
    });
  }
};

exports.verifyOTP = (req, res) => {
  const { email, otp } = req.body;

  console.log("EMAIL:", email);
  console.log("OTP USER:", otp);
  console.log("OTP STORE:", otpStore[email]);

  if (!otpStore[email]) {
    return res.status(400).json({
      success: false,
      message: "OTP không tồn tại hoặc đã hết hạn",
    });
  }

  if (String(otpStore[email]) === String(otp)) {
    delete otpStore[email];

    return res.json({
      success: true,
      message: "OTP đúng",
    });
  }

  return res.status(400).json({
    success: false,
    message: "OTP sai",
  });
};
