import { formatMoney } from "../../utils/money.js";
import dayjs from "dayjs";

export function DeliveryOptions({ cartItem, deliveryOptions }) {
  return (
    <>
      <div className="delivery-options">
        <div className="delivery-options-title">Choose a delivery option:</div>

        {deliveryOptions.map((deliveryOption) => {
          let shippingPrice = "FREE Shipping";
          // Checks for delivery price and assign  delivery price if found
          deliveryOption.priceCents > 0
            ? (shippingPrice = `${formatMoney(deliveryOption.priceCents)} - Shipping`)
            : "FREE Shipping";
          return (
            <div key={deliveryOption.id} className="delivery-option">
              <input
                type="radio"
                checked={cartItem.deliveryOptionId === deliveryOption.id}
                className="delivery-option-input"
                name={`delivery-option-${cartItem.productId}`}
              />
              <div>
                <div className="delivery-option-date">
                  {dayjs(deliveryOption.estimatedDeliveryTimeMs).format(
                    "dddd, MMMM D",
                  )}
                </div>
                <div className="delivery-option-price"> {shippingPrice}</div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
