const Order = require("../models/Order");
const Product = require("../models/Product");
const createOrder = async (req, res) => {
  try {
    const { user, products, shippingAddress, paymentMethod, totalPrice } =
      req.body;

    const formattedProducts = products.map((item) => {
      const finalPrice =
        item.discountPercent > 0
          ? item.price - (item.price * item.discountPercent) / 100
          : item.price;

      return {
        product: item.product, // ID sản phẩm

        name: item.name,
        image: item.image,
        size: item.size,
        qty: item.qty,

        price: item.price,
        discountPercent: item.discountPercent || 0,

        finalPrice,
      };
    });
    let orderCode;
    let exists = true;

    while (exists) {
      orderCode = generateOrderCode();

      exists = await Order.findOne({
        orderCode,
      });
    }
    const order = new Order({
      user,
      products: formattedProducts,
      shippingAddress,
      paymentMethod,
      totalPrice,
      orderCode,
    });

    await order.save();

    /* TRỪ STOCK */
    for (const item of products) {
      const product = await Product.findById(item.product);

      if (product) {
        const variant = product.variants.find((v) => v.size === item.size);

        if (variant) {
          variant.stock -= item.qty;
        }

        await product.save();
      }
    }

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Không tìm thấy đơn hàng",
      });
    }

    order.status = req.body.status;

    await order.save();

    res.json(order);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const generateOrderCode = () => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let code = "";

  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  return "#" + code;
};
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({
      createdAt: -1,
    });

    res.json(orders);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.params.id,
    }).sort({
      createdAt: -1,
    });

    res.json(orders);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const cancelOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Không tìm thấy đơn",
      });
    }

    order.status = "Đã hủy";

    await order.save();

    res.json({
      message: "Hủy đơn thành công",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
module.exports = {
  createOrder,
  getOrders,
  getMyOrders,
  cancelOrder,
  updateOrderStatus,
  generateOrderCode,
};
