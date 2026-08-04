import { Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { HomePage } from "./pages/home/HomePage.jsx";
import { CheckoutPage } from "./pages/checkout/CheckoutPage.jsx";
import { OrdersPage } from "./pages/order/OrdersPage.jsx";
import { TrackingPage } from "./pages/TrackingPage.jsx";
import { PageNotFound } from "./pages/PageNotFound.jsx";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);
  const [deliveryOptions, setDeliveryOption] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState([null]);
  useEffect(() => {
    axios.get(`/api/cart-items?expand=product`).then((response) => {
      setCart(response.data);
    });
  }, []);

  useEffect(() => {
    axios.get(`/api/delivery-options`).then((response) => {
      setDeliveryOption(response.data);
    });

    axios.get(`/api/payment-summary`).then((response) => {
      setPaymentSummary(response.data);
    });
  }, []);

  return (
    <Routes>
      <Route index element={<HomePage cart={cart} />} />
      <Route
        path="/checkout"
        element={
          <CheckoutPage
            cart={cart}
            deliveryOptions={deliveryOptions}
            paymentSummary={paymentSummary}
          />
        }
      />
      <Route path="/orders" element={<OrdersPage cart={cart} />} />
      <Route path="/tracking" element={<TrackingPage />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}

export default App;
