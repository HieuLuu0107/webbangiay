import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NewFeatured from "./pages/NewFeatured";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import SearchPage from "./pages/SearchPage";
import MyOrders from "./pages/MyOrders";
import PaymentSuccess from "./pages/PaymentSuccess";
import Profile from "./pages/Profile";
import Notifications from "./pages/Notifications";
import Address from "./pages/Address";
import Doimk from "./pages/Doimatkhau";
import TLRT from "./pages/Thietlapriengtu";
import Xoataikhoan from "./pages/Xoataikhoan";
import NhapOtp from "./pages/NhapOtp";

import Dashboard from "./pages/admin/Dashboard";
import AdminLogin from "./pages/admin/AdminLogin";
import Products from "./pages/admin/Products";
import CreateProduct from "./pages/admin/CreateProduct";
import EditProduct from "./pages/admin/EditProduct";
import Users from "./pages/admin/Users";
import Orders from "./pages/admin/Orders";
import Categories from "./pages/admin/Categories";
import Manufacturer from "./pages/admin/Manufacturers";
import ChatBot from "./components/ChatBot";
import AdminColor from "./pages/admin/AdminColor";
import Adminreviews from "./pages/admin/reviews";
import CreateManufacturer from "./pages/admin/CreateManufacturer";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/new-featured" element={<NewFeatured />} />
        <Route path="/products/:type" element={<NewFeatured />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/success" element={<OrderSuccess />} />
        <Route path="/search/:keyword" element={<SearchPage />} />
        <Route path="/my-orders" element={<MyOrders />} />
        <Route path="/payment-success" element={<PaymentSuccess />} />
        <Route path="/user/account/profile" element={<Profile />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/user/account/address" element={<Address />} />
        <Route path="/user/account/change-password" element={<Doimk />} />
        <Route path="/user/account/privacy" element={<TLRT />} />
        <Route path="/user/account/delete" element={<Xoataikhoan />} />
        <Route path="/otp" element={<NhapOtp />} />
        */ /* admin
        <Route path="/admin/products" element={<Products />} />
        <Route path="/admin/create-product" element={<CreateProduct />} />
        <Route path="/admin/product/:id/edit" element={<EditProduct />} />
        <Route path="/admin/users" element={<Users />} />
        <Route path="/admin/orders" element={<Orders />} />
        <Route path="/admin/Categories" element={<Categories />} />
        <Route path="/admin/manufacturers" element={<Manufacturer />} />
        <Route path="/admin/AdminColor" element={<AdminColor />} />
        <Route path="/admin/reviews" element={<Adminreviews />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<Dashboard />} />
        <Route path="/admin" element={<Dashboard />} />
        <Route
          path="/admin/manufacturers/create"
          element={<CreateManufacturer />}
        />
      </Routes>
      <ChatBot />
    </BrowserRouter>
  );
}

export default App;
