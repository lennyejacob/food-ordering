import React, { useState, useEffect } from 'react';

const API_BASE_URL = 'http://localhost:5000/api';

function App() {
  const [foods, setFoods] = useState([]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [view, setView] = useState('menu'); // 'menu' or 'history'

  // Fetch Food Menu and Order History on load
  useEffect(() => {
    fetchFoods();
    fetchOrders();
  }, []);

  const fetchFoods = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/foods`);
      const data = await response.json();
      setFoods(data);
    } catch (error) {
      console.error('Error fetching foods:', error);
    }
  };

  const fetchOrders = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/orders`);
      const data = await response.json();
      setOrders(data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  // Add item to cart or update quantity
  const addToCart = (food) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.foodId === food._id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.foodId === food._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { foodId: food._id, name: food.name, price: food.price, quantity: 1 }];
    });
  };

  // Calculate Total Amount
  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Place Order
  const placeOrder = async () => {
    if (cart.length === 0) return alert('Your cart is empty!');

    const newOrder = {
      customerName: 'Student Guest', 
      items: cart,
      totalAmount: totalAmount,
    };

    try {
      const response = await fetch(`${API_BASE_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newOrder),
      });

      if (response.ok) {
        alert('Order placed successfully!');
        setCart([]); // Clear cart
        fetchOrders(); // Refresh order history
        setView('history'); // Navigate to history to show persistence
      }
    } catch (error) {
      console.error('Error placing order:', error);
    }
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Food Ordering System</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <button onClick={() => setView('menu')} style={btnStyle}>Menu & Cart</button>
        <button onClick={() => setView('history')} style={btnStyle}>Order History</button>
      </div>

      {view === 'menu' ? (
        <div style={{ display: 'flex', gap: '40px' }}>
          {/* FOOD MENU SECTION */}
          <div style={{ flex: 1 }}>
            <h2>Menu</h2>
            {foods.length === 0 ? <p>No food items available. Please add some to the database.</p> : null}
            {foods.map((food) => (
              <div key={food._id} style={cardStyle}>
                <h3>{food.name}</h3>
                <p>Price: ${food.price.toFixed(2)}</p>
                <button onClick={() => addToCart(food)} style={actionBtnStyle}>Add to Cart</button>
              </div>
            ))}
          </div>

          {/* CART SECTION */}
          <div style={{ flex: 1, backgroundColor: '#f9f9f9', padding: '20px', borderRadius: '8px' }}>
            <h2>Your Cart</h2>
            {cart.length === 0 ? <p>Cart is empty</p> : null}
            {cart.map((item, index) => (
              <div key={index} style={{ borderBottom: '1px solid #ccc', paddingBottom: '10px', marginBottom: '10px' }}>
                <strong>{item.name}</strong>
                <p>Quantity: {item.quantity}</p>
                <p>Subtotal: ${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
            <h3>Total: ${totalAmount.toFixed(2)}</h3>
            <button onClick={placeOrder} style={{...actionBtnStyle, width: '100%', backgroundColor: '#28a745'}}>Place Order</button>
          </div>
        </div>
      ) : (
        /* ORDER HISTORY SECTION */
        <div>
          <h2>Order History</h2>
          {orders.length === 0 ? <p>No orders found.</p> : null}
          {orders.map((order) => (
            <div key={order._id} style={cardStyle}>
              <p><strong>Order ID:</strong> {order._id}</p>
              <p><strong>Date:</strong> {new Date(order.orderDate).toLocaleString()}</p>
              <p><strong>Customer:</strong> {order.customerName}</p>
              <ul>
                {order.items.map((item, idx) => (
                  <li key={idx}>
                    {item.quantity}x {item.name} - ${(item.price * item.quantity).toFixed(2)}
                  </li>
                ))}
              </ul>
              <h4>Total: ${order.totalAmount.toFixed(2)}</h4>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Basic Inline Styles
const btnStyle = { padding: '10px 20px', marginRight: '10px', cursor: 'pointer', fontSize: '16px' };
const actionBtnStyle = { padding: '8px 16px', cursor: 'pointer', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' };
const cardStyle = { border: '1px solid #ddd', padding: '15px', marginBottom: '15px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' };

export default App;