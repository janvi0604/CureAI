import React, { useState, useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Clock, Users, ShieldCheck, User, RefreshCw } from 'lucide-react';
import './AppointmentBookingPage.css';

export const AppointmentBookingPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { doctor, slot, date } = location.state || {};

  const [isPaid, setIsPaid] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [patientDetails, setPatientDetails] = useState({
    name: '',
    phone: '',
    age: '',
    gender: 'male',
    reason: ''
  });

  // Real-time queue logic
  const [queueAhead, setQueueAhead] = useState(12);
  const [waitTime, setWaitTime] = useState(25); // e.g., 25 mins

  useEffect(() => {
    let timer;
    if (isPaid && queueAhead > 0) {
      // Decrease queue and wait time every 3 seconds for demo purposes
      timer = setInterval(() => {
        setQueueAhead(prev => {
          if (prev <= 1) clearInterval(timer);
          return Math.max(0, prev - 1);
        });
        setWaitTime(prev => Math.max(0, prev - 2)); 
      }, 3000);
    }
    return () => clearInterval(timer);
  }, [isPaid, queueAhead]);

  // If no doctor/slot is passed, redirect back to doctors list
  if (!doctor || !slot) {
    return (
      <div className="appointment-booking-page bg-color">
        <div className="booking-container" style={{ textAlign: 'center', paddingTop: '100px' }}>
          <h2>No Appointment Details Found</h2>
          <p>Please select a doctor and time slot first.</p>
          <Link to="/doctors" className="back-btn-simple" style={{ marginTop: '20px', display: 'inline-block' }}>Browse Doctors</Link>
        </div>
      </div>
    );
  }

  const handlePayment = async (e) => {
    e.preventDefault();
    if (!patientDetails.name || !patientDetails.phone) return;
    
    setIsProcessing(true);
    try {
      const response = await fetch('http://localhost:5000/appointments/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...patientDetails,
          doctor: doctor.name,
          specialty: doctor.specialty,
          date,
          time: slot
        })
      });
      const data = await response.json();
      console.log("Booking successful:", data);
      setIsPaid(true);
    } catch (error) {
      console.error("Booking error:", error);
      alert("Failed to book appointment. Please check if the backend is running.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleInputChange = (e) => {
    setPatientDetails({
      ...patientDetails,
      [e.target.name]: e.target.value
    });
  };

  // Progress percentage (inverse of queue)
  const initialQueue = 12;
  const progressPct = ((initialQueue - queueAhead) / initialQueue) * 100;

  return (
    <div className="appointment-booking-page bg-color">
      {/* Top Bar */}
      <div className="booking-topbar">
        <div className="topbar-inner">
          <Link to={isPaid ? "/" : `/doctors/${doctor.id}`} className="back-link">
            <ArrowLeft size={18} />
            <span>{isPaid ? "Back to Home" : "Back to Doctor Profile"}</span>
          </Link>
        </div>
      </div>

      <div className="booking-container">
        {!isPaid ? (
          /* ── Step 1: Patient Details & Payment ── */
          <>
            <div className="booking-header">
              <h1 className="booking-title">Complete Your Booking</h1>
              <p className="booking-subtitle">You are booking an appointment with <strong>{doctor.name}</strong> on <strong>{date}</strong> at <strong>{slot}</strong></p>
            </div>

            <form className="booking-form-card" onSubmit={handlePayment}>
              <h3 className="form-section-title"><User size={18} /> Patient Details</h3>
              
              <div className="form-group">
                <label>Full Name</label>
                <input 
                  type="text" 
                  name="name" 
                  placeholder="Enter patient's full name" 
                  value={patientDetails.name}
                  onChange={handleInputChange}
                  required 
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Phone Number</label>
                  <input 
                    type="tel" 
                    name="phone" 
                    placeholder="10-digit mobile number" 
                    value={patientDetails.phone}
                    onChange={handleInputChange}
                    required 
                  />
                </div>
                <div className="form-group">
                  <label>Age</label>
                  <input 
                    type="number" 
                    name="age" 
                    placeholder="e.g. 28" 
                    value={patientDetails.age}
                    onChange={handleInputChange}
                    required 
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Gender</label>
                <select name="gender" value={patientDetails.gender} onChange={handleInputChange}>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Reason for Visit (Optional)</label>
                <textarea 
                  name="reason" 
                  placeholder="Briefly describe your symptoms" 
                  rows="3"
                  value={patientDetails.reason}
                  onChange={handleInputChange}
                ></textarea>
              </div>

              <div className="payment-summary">
                <div className="summary-row">
                  <span>Consultation Fee</span>
                  <span>₹{doctor.fee ? doctor.fee.replace(/\D/g, '') : '300'}</span>
                </div>
                <div className="summary-row">
                  <span>Platform Fee</span>
                  <span>₹20</span>
                </div>
                <div className="summary-row total-row">
                  <span>Total Amount</span>
                  <span>₹{(parseInt(doctor.fee ? doctor.fee.replace(/\D/g, '') : '300') + 20).toString()}</span>
                </div>
              </div>

              <button 
                type="submit" 
                className={`pay-btn ${isProcessing ? 'processing' : ''}`}
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <span className="spinner-loader">Processing Payment...</span>
                ) : (
                  <>
                    <ShieldCheck size={18} />
                    Pay Securely & Confirm Booking
                  </>
                )}
              </button>
              <p className="secure-badge">🔒 100% Secure Payment Powered by Razorpay</p>
            </form>
          </>
        ) : (
          /* ── Step 2: Token Confirmation with LIVE Wait Time ── */
          <>
            {/* Success Header */}
            <div className="success-header">
              <div className="success-icon-wrapper">
                <CheckCircle2 size={48} color="#22c55e" />
              </div>
              <h1 className="success-title">Appointment Confirmed!</h1>
              <p className="success-subtitle">Your digital token has been generated</p>
            </div>

            {/* Token Card */}
            <div className="token-card">
              <p className="token-label">Token Number</p>
              <h2 className="token-number">65</h2>
              <span className="token-status">confirmed</span>
            </div>

            {/* Queue Status Card */}
            <div className="queue-status-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h3 className="queue-title" style={{ margin: 0 }}>Live Queue Status</h3>
                <span className="live-badge"><RefreshCw size={12} className="spin-icon" /> Live</span>
              </div>
              
              <div className="queue-progress-section">
                <div className="queue-position-text">
                  <span className="queue-label">Queue Position</span>
                  <span className="queue-ahead">{queueAhead === 0 ? "It's your turn!" : `${queueAhead} ahead`}</span>
                </div>
                <div className="queue-progress-bar">
                  <div className="queue-progress-fill transition-bar" style={{ width: `${Math.max(5, progressPct)}%` }}></div>
                </div>
              </div>

              <div className="queue-metrics">
                <div className="queue-metric">
                  <Clock size={16} color="#A855F7" />
                  <div>
                    <p className="metric-label">Estimated Wait Time</p>
                    <p className="metric-value">{waitTime} mins</p>
                  </div>
                </div>
                <div className="queue-metric">
                  <Users size={16} color="#F97316" />
                  <div>
                    <p className="metric-label">Total in Queue</p>
                    <p className="metric-value">13</p>
                  </div>
                </div>
              </div>
            </div>
            
            <Link to="/doctors" className="back-btn-simple" style={{ marginTop: '20px', textAlign: 'center' }}>
              Book Another Appointment
            </Link>
          </>
        )}
      </div>
    </div>
  );
};
