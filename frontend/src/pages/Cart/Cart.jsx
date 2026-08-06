import React, { useContext } from "react";
import "./Cart.css";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from "react-router-dom";

const Cart = ({ setShowLogin }) => {
  const { cartItems, food_list, removeFromCart, getTotal, url, token } =
    useContext(StoreContext);

  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!token) {
      setShowLogin(true);  // open login popup
    } else {
      navigate("/order");
    }
  };

  // Calculate totals
  const subtotal = getTotal();
  const finalTotal = subtotal;

  return (
    <div className="cart">
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />
        {food_list.map((item, index) => {
          if (cartItems[item._id] > 0) {
            return (
              <div key={index}>
                <div className="cart-items-title cart-items-item">
                  <img 
                    src={typeof item.image === 'string' && (item.image.startsWith('/') || item.image.startsWith('http') || item.image.startsWith('data:') || item.image.startsWith('blob:')) ? item.image : typeof item.image !== 'string' ? item.image : `${url}/images/${item.image}`} 
                    alt={item.name} 
                  />
                  <p>{item.name}</p>
                  <p>${item.price}</p>
                  <p>{cartItems[item._id]}</p>
                  <p>${item.price * cartItems[item._id]}</p>
                  <p onClick={() => removeFromCart(item._id)} className="cross">
                    x
                  </p>
                </div>
                <hr />
              </div>
            );
          }
        })}
      </div>
      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Cart Total</h2>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>${subtotal}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <p>Delivery fee</p>
              <p>${getTotal() === 0 ? 0 : 2.0}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <p>Total</p>
              <p>${getTotal() === 0 ? 0 : getTotal() + 2}</p>
            </div>
          </div>
          <button onClick={handleCheckout}>
            Proceed to checkout
          </button>
        </div>
        <div className="cart-promo-code">
          <div>
            <p>If you have promo code, Enter it here</p>
            <div className="cart-code">
              <input type="text" placeholder="PromoCode" />
              <button>Submit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
