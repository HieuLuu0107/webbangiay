const mongoose = require("mongoose");

const userSchema = mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
    },

    lastName: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },
    gender: {
      type: String,
      default: "",
    },

    address: {
      province: {
        type: String,
        default: "",
      },
      district: {
        type: String,
        default: "",
      },
      ward: {
        type: String,
        default: "",
      },
      detail: {
        type: String,
        default: "",
      },
    },

    avatar: {
      type: String,
      default: "",
    },

    role: {
      type: String,
      default: "user",
    },

    birthday: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("User", userSchema);
