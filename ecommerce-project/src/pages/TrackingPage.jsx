import { NavLink } from "react-router-dom";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { Header } from "../components/Header.jsx";
import dayjs from "dayjs";
import "./TrackingPage.css";

const currentDate = Date.now();

export function TrackingPage({ cart }) {
  const [trackingData, setTrackingData] = useState(null);
  //const params = useParams();
  //console.log("TrackingPage params:", params);
  const { orderId, productId } = useParams();

  useEffect(() => {
    const getTrackingData = async () => {
      try {
        const response = await axios.get(
          `/api/orders/${orderId}?expand=products`,
        );
        setTrackingData(response.data);
      } catch (error) {
        alert("Error fetching tracking data:", error);
      }
    };
    getTrackingData();
  }, [orderId]);
  if (!trackingData) {
    return null;
  }

  let delivered = "Arriving on";

  const orderedProduct = trackingData.products.find((orderProduct) => {
    return orderProduct.productId === productId;
  });
  //console.log(`Tracked Products: ${orderedProduct.quantity}`);
  const totalDeliveryTimeMs =
    orderedProduct.estimatedDeliveryTimeMs - orderId.orderTimeMs;
  const timePastMs = dayjs().valueOf() - orderId.orderTimeMs;
  const deliveryPercent = timePastMs / totalDeliveryTimeMs;
  return (
    <>
      <title>Tracking Page</title>
      <Header cart={cart} />
      <div className="tracking-page">
        <div className="order-tracking">
          <NavLink to="/orders" className="back-to-orders-link link-primary">
            View all orders
          </NavLink>
          {/*(!trackingData) ?<div> null</div>:*/}

          <div className="delivery-date">
            Arriving on{" "}
            {dayjs(orderedProduct.estimatedDeliveryTimeMs).format("MMMM D")}
          </div>
          <div className="product-info">{orderedProduct.product.name}</div>
          <div className="product-info">
            Quantity: {orderedProduct.quantity}
          </div>
          <img className="product-image" src={orderedProduct.product.image} />
          <div className="progress-labels-container">
            <div className="progress-label">
              Preparing: {dayjs(trackingData.createdAt).format("MMMM D")}
            </div>
            <div className="progress-label current-status">Shipped:</div>
            <div className="progress-label">
              {orderedProduct.estimatedDeliveryTimeMs < currentDate &&
                (delivered = "Delivered")}
              {delivered}:{" "}
              {dayjs(orderedProduct.estimatedDeliveryTimeMs).format(
                "YYYY dddd, MMMM D",
              )}{" "}
            </div>
          </div>
          <div className="progress-bar-container">
            <div
              className="progress-bar"
              style={{ width: `${deliveryPercent}%` }}
            ></div>
          </div>
        </div>
      </div>
    </>
  );
}
