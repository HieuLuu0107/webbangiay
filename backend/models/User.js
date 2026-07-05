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

    address: [
      {
        _id: {
          type: mongoose.Schema.Types.ObjectId,
          default: () => new mongoose.Types.ObjectId(),
        },

        detail: String,
        ward: String,
        province: String,
        name: String,
        phone: String,
        isDefault: {
          type: Boolean,
          default: false,
        },
      },
    ],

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
