import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Checkout = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  
  // State for input formatting
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  
  // Payment Stages: 'card' -> 'otp' -> 'success'
  const [paymentStage, setPaymentStage] = useState('card');
  const [otp, setOtp] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const fetchCourse = async () => {
      const token = localStorage.getItem('token');
      try {
        const response = await axios.get('http://localhost:5000/api/courses', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const foundCourse = (response.data.courses || response.data).find(c => c._id === id);
        setCourse(foundCourse);
      } catch (err) {
        console.error('Failed to load course for checkout');
      }
    };
    fetchCourse();
  }, [id]);

  // --- NEW: Input Handlers for Formatting ---
  const handleCardNumberChange = (e) => {
    // Remove non-digits and limit to 16
    let value = e.target.value.replace(/\D/g, '').slice(0, 16);
    // Add space every 4 digits
    const formatted = value.match(/.{1,4}/g)?.join(' ') || '';
    setCardNumber(formatted);
  };

  const handleExpiryChange = (e) => {
    // Remove non-digits and limit to 4
    let value = e.target.value.replace(/\D/g, '').slice(0, 4);
    let formatted = value;
    if (value.length >= 3) {
      formatted = `${value.slice(0, 2)}/${value.slice(2)}`;
    }
    setExpiry(formatted);
  };

  const handleCardSubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentStage('otp');
    }, 1500);
  };

  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    setIsProcessing(true);
    
    setTimeout(async () => {
      try {
        const token = localStorage.getItem('token');
        await axios.post(`http://localhost:5000/api/courses/${id}/enroll`, {}, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        setIsProcessing(false);
        setPaymentStage('success');
        
        setTimeout(() => {
          navigate('/student/my-courses');
        }, 3000);
        
      } catch (err) {
        alert('Database enrollment failed. ' + (err.response?.data?.message || ''));
        setIsProcessing(false);
      }
    }, 2000);
  };

  if (!course) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading secure checkout...</div>;

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', backgroundColor: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', borderBottom: '1px solid #e2e8f0', paddingBottom: '20px', marginBottom: '20px' }}>
        <h2 style={{ margin: 0, color: '#1f2937' }}>Secure Checkout</h2>
        <p style={{ margin: '5px 0 0 0', color: '#64748b' }}>{course.title}</p>
        <h1 style={{ margin: '10px 0 0 0', color: '#10b981' }}>₹{course.price}</h1>
      </div>

      {/* STAGE 1: CARD DETAILS */}
      {paymentStage === 'card' && (
        <form onSubmit={handleCardSubmit}>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', color: '#475569' }}>Card Number</label>
            <input 
              type="text" 
              placeholder="XXXX XXXX XXXX XXXX" 
              value={cardNumber}
              onChange={handleCardNumberChange}
              required 
              style={{ width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #cbd5e1', boxSizing: 'border-box', letterSpacing: '2px' }} 
            />
          </div>
          <div style={{ display: 'flex', gap: '15px', marginBottom: '25px' }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', color: '#475569' }}>Expiry</label>
              <input 
                type="text" 
                placeholder="MM/YY" 
                value={expiry}
                onChange={handleExpiryChange}
                required 
                style={{ width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }} 
              />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', color: '#475569' }}>CVV</label>
              <input type="password" placeholder="•••" required maxLength="3" style={{ width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }} />
            </div>
          </div>
          <button type="submit" disabled={isProcessing} style={{ width: '100%', padding: '14px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '6px', fontWeight: 'bold', fontSize: '16px', cursor: isProcessing ? 'not-allowed' : 'pointer', opacity: isProcessing ? 0.7 : 1 }}>
            {isProcessing ? 'Connecting to Bank...' : `Pay ₹${course.price}`}
          </button>
        </form>
      )}

      {/* STAGE 2: OTP VERIFICATION */}
      {paymentStage === 'otp' && (
        <form onSubmit={handleOtpSubmit} style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '40px', marginBottom: '10px' }}>📱</div>
          <h3 style={{ margin: '0 0 10px 0' }}>Enter Bank OTP</h3>
          <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '20px' }}>An OTP has been sent to your registered mobile number ending in **49.</p>
          
          <input 
            type="text" 
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter 6-digit OTP" 
            required 
            maxLength="6" 
            style={{ width: '200px', padding: '12px', borderRadius: '6px', border: '2px solid #3b82f6', boxSizing: 'border-box', textAlign: 'center', fontSize: '18px', letterSpacing: '4px', marginBottom: '20px' }} 
          />
          
          <button type="submit" disabled={isProcessing} style={{ width: '100%', padding: '14px', backgroundColor: '#10b981', color: 'white', border: 'none', borderRadius: '6px', fontWeight: 'bold', fontSize: '16px', cursor: isProcessing ? 'not-allowed' : 'pointer' }}>
            {isProcessing ? 'Verifying Payment...' : 'Verify & Complete Payment'}
          </button>
        </form>
      )}

      {/* STAGE 3: SUCCESS */}
      {paymentStage === 'success' && (
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <div style={{ fontSize: '60px', marginBottom: '10px' }}>✅</div>
          <h2 style={{ color: '#10b981', margin: '0 0 10px 0' }}>Payment Successful!</h2>
          <p style={{ color: '#64748b' }}>Transaction ID: TXN-{Math.floor(Math.random() * 1000000)}</p>
          <p style={{ fontSize: '14px', color: '#94a3b8', marginTop: '20px' }}>Redirecting to your courses...</p>
        </div>
      )}
      
      {paymentStage !== 'success' && (
        <button onClick={() => navigate('/student')} style={{ width: '100%', marginTop: '15px', padding: '10px', background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}>
          Cancel Transaction
        </button>
      )}
    </div>
  );
};

export default Checkout;