import React, { useState } from 'react';
import { Package, Search, X, CheckCircle, Truck, Clock } from 'lucide-react';

const OrderTracking = ({ isOpen, onClose }) => {
  const [orderId, setOrderId] = useState('');
  const [status, setStatus] = useState(null);

  const handleTrack = (e) => {
    e.preventDefault();
    if (!orderId.trim()) return;
    
    // Simulate API call
    setTimeout(() => {
      // Fake status based on length or randomness
      const statuses = ['processing', 'shipped', 'delivered'];
      const fakeStatus = statuses[Math.floor(Math.random() * statuses.length)];
      setStatus(fakeStatus);
    }, 600);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content order-tracking-modal">
        <button className="close-modal" onClick={onClose}><X /></button>
        <h2><Package className="inline-icon" /> Track Your Order</h2>
        <p className="modal-subtitle">Enter your order ID to see the current status of your delivery.</p>
        
        <form onSubmit={handleTrack} className="tracking-form">
          <div className="input-group">
            <input 
              type="text" 
              placeholder="e.g. LH-12345" 
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              required
            />
            <button type="submit" className="btn-primary search-btn"><Search size={18} /></button>
          </div>
        </form>

        {status && (
          <div className="tracking-result">
            <div className={`status-step ${status === 'processing' || status === 'shipped' || status === 'delivered' ? 'active' : ''}`}>
              <Clock className="status-icon" />
              <span>Processing</span>
            </div>
            <div className={`status-divider ${status === 'shipped' || status === 'delivered' ? 'active' : ''}`}></div>
            <div className={`status-step ${status === 'shipped' || status === 'delivered' ? 'active' : ''}`}>
              <Truck className="status-icon" />
              <span>Shipped</span>
            </div>
            <div className={`status-divider ${status === 'delivered' ? 'active' : ''}`}></div>
            <div className={`status-step ${status === 'delivered' ? 'active' : ''}`}>
              <CheckCircle className="status-icon" />
              <span>Delivered</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderTracking;
