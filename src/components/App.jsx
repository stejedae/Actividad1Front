import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "../context/auth/AuthProvider";
import { CartProvider } from "../context/cart/CartProvider";
import Menu from "./Menu/Menu";
import MainContent from "./MainContent/MainContent";
import Footer from "./Footer/Footer";
import Cart from "./Cart/Cart";
import Landing from "./Landing/Landing";
import Login from "./Login/Login";
import Home from "./Home/Home";
import BookDetail from "./BookDetail/BookDetail";
import Checkout from "./Checkout/Checkout";
import Profile from "./Profile/Profile";
import PrivateRoute from "./PrivateRoute/PrivateRoute";
import NotFound from "./NotFound/NotFound";

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <div className="app-layout">
            <Menu />
            <Cart />
            <Routes>
              <Route path="/" element={<MainContent />}>
                <Route index element={<Landing />} />
                <Route path="login" element={<Login />} />
                <Route path="home" element={<Home />} />
                <Route path="books/:bookId" element={<BookDetail />} />
                <Route path="checkout" element={<PrivateRoute><Checkout /></PrivateRoute>} />
                <Route path="profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
            <Footer />
          </div>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}
