/* bảo vệ API
chỉ user đăng nhập mới dùng được
phân quyền admin */

const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  let token;

  /* CHECK TOKEN */

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      /* GET TOKEN */

      token = req.headers.authorization.split(" ")[1];

      /* VERIFY TOKEN */

      const decoded = jwt.verify(
        token,

        process.env.JWT_SECRET,
      );

      /* SAVE USER INFO */

      req.user = decoded;

      next();
    } catch (error) {
      return res.status(401).json({
        message: "Token Failed",
      });
    }
  }

  if (!token) {
    return res.status(401).json({
      message: "No Token",
    });
  }
};

module.exports = {
  protect,
};
