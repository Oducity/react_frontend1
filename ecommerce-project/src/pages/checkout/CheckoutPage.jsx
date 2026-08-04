import "./checkout-header.css";
import "./CheckoutPage.css";
import { OrderSummary } from "./OrderSummary.jsx";
import { PaymentSummary } from "./PaymentSummary.jsx";
import { CheckoutHeaderContent } from "./CheckoutHeaderContent.jsx";

export function CheckoutPage({ cart, deliveryOptions, paymentSummary }) {
  return (
    <>
      <title>Checkout</title>
      <div className="checkout-header">
        <CheckoutHeaderContent paymentSummary={paymentSummary} />
      </div>

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <OrderSummary cart={cart} deliveryOptions={deliveryOptions} />
          <PaymentSummary paymentSummary={paymentSummary} />
        </div>
      </div>
    </>
  );
}
