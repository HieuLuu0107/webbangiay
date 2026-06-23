const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    products: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
        },

        name: String,

        image: String,

        size: Number,

        qty: Number,

        price: Number,

        discountPercent: {
          type: Number,
          default: 0,
        },
        reviewed: {
          type: Boolean,
          default: false,
        },

        finalPrice: {
          type: Number,
          default: 0,
        },
      },
    ],
    orderCode: {
      type: String,
      unique: true,
    },
    shippingAddress: {
      name: String,

      phone: String,

      address: String,
    },

    paymentMethod: String,

    totalPrice: Number,
    status: {
      type: String,
      default: "Chờ xác nhận",
    },

    isPaid: {
      type: Boolean,
      default: false,
    },

    paidAt: Date,

    transactionId: String,
  },

  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Order", orderSchema);
