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
    const getCartData = async () => {
      try {
        const response = await axios.get(`/api/cart-items?expand=product`);
        setCart(response.data);
      } catch (error) {
        alert("Error fetching cart items. Please try again later.");
        console.error("Error fetching cart items:", error);
      }
    };
    getCartData();

    const getDeliveryOptions = async () => {
      try {
        const response = await axios.get(`/api/delivery-options`);
        setDeliveryOption(response.data);
      } catch (error) {
        alert("Error fetching delivery options. Please try again later.");
        console.error("Error fetching delivery options:", error);
      }
    };
    getDeliveryOptions();

    const getPaymentSummary = async () => {
      try {
        const response = await axios.get(`/api/payment-summary`);
        setPaymentSummary(response.data);
      } catch (error) {
        alert("Error fetching payment summary. Please try again later.");
        console.error("Error fetching payment summary:", error);
      }
    };
    getPaymentSummary();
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
      <Route
        path="tracking/:orderId/:productId"
        element={<TrackingPage cart={cart} />}
      />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}

export default App;
