import { Routes, Route } from "react-router-dom";
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";
import Home from "./components/Home"
import Products from "./components/Products";
import Account from "./components/Account"
import PrivateRoutes from "./components/auth/PrivateRoute";
import PrivateRoutesAdmin from "./components/auth/PrivateRouteAdmin";
import ProductDetails from "./components/ProductDetails"
// Admin
import Admin from "./components/admin/Admin"
import AdminProduct from "./components/admin/AdminProduct"
import AdminUser from "./components/admin/AdminUser"



function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        //Routes pour users connectées
        <Route element={<PrivateRoutes />}>
          <Route element={<Home />} path="/home" />
          <Route element={<Products />} path="/products" />
          <Route element={<Account />} path="/account" />
          <Route element={<ProductDetails />} path="/product-detail/:id" />
            //Routes pour Admins
            <Route element={<PrivateRoutesAdmin />}>
              <Route element={<Admin />} path="/admin" />
              <Route element={<AdminProduct />} path="/admin/product" />
              <Route element={<AdminUser />} path="/admin/user" />
            </Route>
        </Route>
      </Routes>
    </>
  );
}

export default App
