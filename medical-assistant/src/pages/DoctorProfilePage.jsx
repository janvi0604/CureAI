import React, { useState } from 'react';
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Star, MapPin, Users, Clock, Calendar as CalendarIcon, MessageSquare, X, ShieldCheck, User } from 'lucide-react';
import './DoctorProfilePage.css';

export const DoctorProfilePage = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  // Modal & Stepper State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const [patientDetails, setPatientDetails] = useState({
    name: '',
    phone: '',
    age: '',
    dob: '',
    gender: 'male',
    aadhaar: '',
    reason: ''
  });

  // Real-time queue logic for Step 5
  const [queueAhead, setQueueAhead] = useState(12);
  const [waitTime, setWaitTime] = useState(25);
  
  React.useEffect(() => {
    let timer;
    if (currentStep === 5 && queueAhead > 0) {
      timer = setInterval(() => {
        setQueueAhead(prev => {
          if (prev <= 1) clearInterval(timer);
          return Math.max(0, prev - 1);
        });
        setWaitTime(prev => Math.max(0, prev - 2)); 
      }, 3000);
    }
    return () => clearInterval(timer);
  }, [currentStep, queueAhead]);

  const passedDoctor = location.state?.doctor;
  
  // Fallback mock
  const mockDoctor = {
    id: 1,
    name: 'Dr. Rajesh Kumar',
    specialty: 'General Physician',
    rating: 4.8,
    experience: '15 years',
    fee: '300',
    distance: '1.2 km',
    clinic: 'City Health Center',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200&h=200'
  };

  const currentDoctor = passedDoctor ? {
    ...passedDoctor,
    qualifications: passedDoctor.specialty === 'General Physician' ? 'MBBS, MD - General Medicine' : `MBBS, MD - ${passedDoctor.specialty}`,
    languages: ['English', 'Hindi', 'Regional Language'],
    bio: `Experienced ${passedDoctor.specialty.toLowerCase()} with expertise in treating common ailments and providing comprehensive healthcare to patients.`,
    queue: passedDoctor.patients ? `${passedDoctor.patients} patients` : '3 patients',
    avgWait: passedDoctor.waitTime || '15 mins',
    nextAvailable: passedDoctor.nextSlot || '10:30 AM',
    fee: passedDoctor.fee ? `₹${passedDoctor.fee.replace(/\D/g, '')}` : '₹300',
    reviews: [
      { id: 1, name: 'Amit Sharma', rating: 5, date: 'Mar 15, 2026', tags: 'Fever and Cold', text: 'Excellent doctor! Very patient and explains everything clearly. Helped me recover from my fever quickly.', likes: 24 }
    ]
  } : {
    ...mockDoctor,
    qualifications: 'MBBS, MD - General Medicine',
    languages: ['English', 'Hindi', 'Tamil'],
    bio: 'Experienced general physician with expertise in treating common ailments and preventive healthcare.',
    queue: '3 patients',
    avgWait: '15 mins',
    nextAvailable: '10:30 AM',
    fee: '₹300',
    reviews: [
      { id: 1, name: 'Amit Sharma', rating: 5, date: 'Mar 15, 2026', tags: 'Fever and Cold', text: 'Excellent doctor! Very patient and explains everything clearly. Helped me recover from my fever quickly.', likes: 24 }
    ]
  };

  const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  // Modal functions
  const handleOpenModal = () => {
    if (localStorage.getItem('isLoggedIn') === 'true') {
      setIsModalOpen(true);
    } else {
      navigate('/login', { state: { returnTo: location.pathname } });
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setCurrentStep(1);
    setSelectedDate(null);
    setSelectedTime(null);
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 4));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  const handleInputChange = (e) => {
    setPatientDetails({
      ...patientDetails,
      [e.target.name]: e.target.value
    });
  };

  const handlePayment = (e) => {
    e.preventDefault();
    if (!patientDetails.name || !patientDetails.phone || !patientDetails.aadhaar) return;
    
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setCurrentStep(5); // Move to Token step instead of navigating
    }, 2000);
  };

  // Generate 6 dates for Step 1
  const getDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 6; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      dates.push({
        dayNum: d.getDate(),
        monthStr: d.toLocaleDateString('en-US', { month: 'short' }),
        dayStr: d.toLocaleDateString('en-US', { weekday: 'short' }),
        isToday: i === 0,
        fullStr: d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
      });
    }
    return dates;
  };
  const modalDates = getDates();

  // Time Slots for Step 2
  const timeSlots = {
    morning: [
      { time: '09:00 AM', available: true }, { time: '09:30 AM', available: true }, { time: '10:00 AM', available: true },
      { time: '10:30 AM', available: false }, { time: '11:00 AM', available: true }, { time: '11:30 AM', available: true }
    ],
    afternoon: [
      { time: '12:00 PM', available: true }, { time: '02:00 PM', available: true }, { time: '02:30 PM', available: false },
      { time: '03:00 PM', available: true }, { time: '03:30 PM', available: true }, { time: '', available: false }
    ],
    evening: [
      { time: '04:00 PM', available: true }, { time: '04:30 PM', available: true }, { time: '05:00 PM', available: false },
      { time: '05:30 PM', available: true }, { time: '06:00 PM', available: true }, { time: '', available: false }
    ]
  };

  return (
    <div className="doctor-profile-page bg-color">
      {/* Top Bar */}
      <div className="profile-topbar">
        <div className="topbar-inner">
          <Link to="/doctors" className="back-link">
            <ArrowLeft size={18} />
            <span>Back</span>
          </Link>
        </div>
      </div>

      <div className="profile-container">
        
        {/* Main Info Card */}
        <div className="profile-card main-info-card">
          <div className="profile-card-content">
            <div className="profile-header-row">
              <img src={currentDoctor.image} alt={currentDoctor.name} className="profile-img" />
              <div className="profile-header-details">
                <h1 className="profile-name">{currentDoctor.name}</h1>
                <p className="profile-specialty">{currentDoctor.specialty}</p>
                <p className="profile-qualifications">{currentDoctor.qualifications}</p>
                
                <div className="profile-stats">
                  <div className="profile-rating">
                    <Star size={16} fill="#F59E0B" color="#F59E0B" />
                    <span>{currentDoctor.rating}</span>
                  </div>
                  <span className="profile-exp">{currentDoctor.experience}</span>
                </div>

                <div className="profile-languages">
                  {currentDoctor.languages.map(lang => (
                    <span key={lang} className="lang-chip">{lang}</span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="profile-bio-divider"></div>
            <p className="profile-bio">{currentDoctor.bio}</p>
          </div>
        </div>

        {/* Details Grid */}
        <div className="profile-details-grid">
          <div className="profile-card details-card">
            <h3 className="card-title">Clinic Details</h3>
            <div className="detail-row">
              <div className="icon-wrapper blue"><MapPin size={18} /></div>
              <div>
                <p className="detail-primary">{currentDoctor.clinic}</p>
                <p className="detail-secondary">{currentDoctor.distance}</p>
              </div>
            </div>
          </div>

          <div className="profile-card details-card">
            <h3 className="card-title">Consultation Fee</h3>
            <div className="detail-row fee-row">
              <span className="rupee-icon green">₹</span>
              <span className="fee-amount green">{currentDoctor.fee.replace('₹', '')}</span>
            </div>
          </div>
        </div>

        {/* Queue Status */}
        <div className="profile-card queue-card">
          <h3 className="card-title">Current Queue Status</h3>
          <div className="queue-stats-grid">
            <div className="queue-stat">
              <Users size={16} color="#F97316" />
              <div>
                <p className="stat-label">Current Queue</p>
                <p className="stat-value">{currentDoctor.queue}</p>
              </div>
            </div>
            
            <div className="queue-stat">
              <Clock size={16} color="#A855F7" />
              <div>
                <p className="stat-label">Avg. Wait Time</p>
                <p className="stat-value">{currentDoctor.avgWait}</p>
              </div>
            </div>
            
            <div className="queue-stat">
              <CalendarIcon size={16} color="#2563EB" />
              <div>
                <p className="stat-label">Next Available</p>
                <p className="stat-value">{currentDoctor.nextAvailable}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Availability Section */}
        <div className="profile-card availability-card">
          <h3 className="card-title">Availability</h3>
          <div className="week-pills">
            {daysOfWeek.map((day, i) => (
              <span key={day} className={`week-pill ${i < 6 ? 'active' : ''}`}>{day}</span>
            ))}
          </div>
        </div>

        {/* Book Appointment Button */}
        <button className="book-appointment-btn" onClick={handleOpenModal}>
          Book Appointment
        </button>

        {/* Tabs */}
        <div className="segmented-tabs">
          <button className="tab-btn active">Reviews</button>
          <button className="tab-btn">Messages</button>
        </div>

        {/* Reviews Section */}
        <div className="reviews-section">
          {currentDoctor.reviews.map(review => (
            <div key={review.id} className="review-item">
              <div className="review-header">
                <div className="reviewer-info">
                  <div className="reviewer-avatar blue-avatar">
                    <User size={18} />
                  </div>
                  <div>
                    <p className="reviewer-name">{review.name}</p>
                    <p className="review-date">{review.date}</p>
                  </div>
                </div>
                <div className="review-rating-badge">
                  <Star size={12} fill="#16a34a" color="#16a34a" />
                  <span>{review.rating}</span>
                </div>
              </div>
              <div className="review-tags">
                <span className="review-tag">{review.tags}</span>
              </div>
              <p className="review-text">{review.text}</p>
              <p className="review-likes">👍 {review.likes} found this helpful</p>
            </div>
          ))}
        </div>

      </div>

      {/* ── Booking Modal ── */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Book Appointment with {currentDoctor.name}</h2>
              <button className="close-modal-btn" onClick={closeModal}><X size={20} /></button>
            </div>

            {/* Stepper indicator */}
            <div className="stepper">
              {[1, 2, 3, 4].map(step => (
                <React.Fragment key={step}>
                  <div className={`step-circle ${currentStep >= step ? 'active' : ''}`}>
                    {step}
                  </div>
                  {step < 4 && <div className={`step-line ${currentStep > step ? 'active' : ''}`}></div>}
                </React.Fragment>
              ))}
            </div>

            <div className="modal-body">
              {/* Step 1: Date */}
              {currentStep === 1 && (
                <>
                  <h3 className="step-title"><CalendarIcon size={18} /> Select Date</h3>
                  <div className="date-grid">
                    {modalDates.map((d, i) => (
                      <div 
                        key={i} 
                        className={`date-card ${selectedDate?.dayNum === d.dayNum ? 'selected' : ''}`}
                        onClick={() => setSelectedDate(d)}
                      >
                        <span className="date-num">{d.dayNum}</span>
                        <span className="date-month">{d.monthStr}</span>
                        <span className="date-day">{d.dayStr}</span>
                        {d.isToday && <span className="date-today-badge">Today</span>}
                      </div>
                    ))}
                  </div>
                  <div className="modal-footer">
                    <button className="modal-btn-next" disabled={!selectedDate} onClick={nextStep}>Next</button>
                  </div>
                </>
              )}

              {/* Step 2: Time */}
              {currentStep === 2 && (
                <>
                  <h3 className="step-title"><Clock size={18} /> Select Time Slot</h3>
                  
                  <div className="time-group">
                    <h4 className="time-group-label">Morning</h4>
                    <div className="time-grid">
                      {timeSlots.morning.map((slot, i) => slot.time ? (
                        <button 
                          key={i} 
                          className={`time-slot-btn ${!slot.available ? 'unavailable' : ''} ${selectedTime === slot.time ? 'selected' : ''}`}
                          disabled={!slot.available}
                          onClick={() => setSelectedTime(slot.time)}
                        >
                          {slot.time}
                        </button>
                      ) : <div key={i}></div>)}
                    </div>
                  </div>

                  <div className="time-group">
                    <h4 className="time-group-label">Afternoon</h4>
                    <div className="time-grid">
                      {timeSlots.afternoon.map((slot, i) => slot.time ? (
                        <button 
                          key={i} 
                          className={`time-slot-btn ${!slot.available ? 'unavailable' : ''} ${selectedTime === slot.time ? 'selected' : ''}`}
                          disabled={!slot.available}
                          onClick={() => setSelectedTime(slot.time)}
                        >
                          {slot.time}
                        </button>
                      ) : <div key={i}></div>)}
                    </div>
                  </div>

                  <div className="time-group">
                    <h4 className="time-group-label">Evening</h4>
                    <div className="time-grid">
                      {timeSlots.evening.map((slot, i) => slot.time ? (
                        <button 
                          key={i} 
                          className={`time-slot-btn ${!slot.available ? 'unavailable' : ''} ${selectedTime === slot.time ? 'selected' : ''}`}
                          disabled={!slot.available}
                          onClick={() => setSelectedTime(slot.time)}
                        >
                          {slot.time}
                        </button>
                      ) : <div key={i}></div>)}
                    </div>
                  </div>

                  <p className="unavailable-note">* Unavailable slots are already booked</p>

                  <div className="modal-footer">
                    <button className="modal-btn-back" onClick={prevStep}>Back</button>
                    <button className="modal-btn-next" disabled={!selectedTime} onClick={nextStep}>Next</button>
                  </div>
                </>
              )}

              {/* Step 3: Form */}
              {currentStep === 3 && (
                <>
                  <h3 className="step-title"><User size={18} /> Patient Details</h3>
                  <form className="booking-form-modal">
                    <div className="form-group">
                      <label>Full Name</label>
                      <input type="text" name="name" value={patientDetails.name} onChange={handleInputChange} required />
                    </div>
                    <div className="form-group">
                      <label>Phone Number</label>
                      <input type="tel" name="phone" value={patientDetails.phone} onChange={handleInputChange} required />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                      <div className="form-group">
                        <label>Age</label>
                        <input type="number" name="age" value={patientDetails.age} onChange={handleInputChange} required />
                      </div>
                      <div className="form-group">
                        <label>Date of Birth</label>
                        <input type="date" name="dob" value={patientDetails.dob} onChange={handleInputChange} required max={new Date().toISOString().split('T')[0]} />
                      </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                      <div className="form-group">
                        <label>Gender</label>
                        <select name="gender" value={patientDetails.gender} onChange={handleInputChange} className="modal-select">
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>Aadhaar Number</label>
                        <input type="text" name="aadhaar" value={patientDetails.aadhaar} onChange={handleInputChange} placeholder="12-digit number" required maxLength={12} />
                      </div>
                    </div>
                  </form>
                  <div className="modal-footer">
                    <button className="modal-btn-back" onClick={prevStep}>Back</button>
                    <button className="modal-btn-next" disabled={!patientDetails.name || !patientDetails.phone || !patientDetails.dob || !patientDetails.aadhaar || patientDetails.aadhaar.length < 12} onClick={nextStep}>Next</button>
                  </div>
                </>
              )}

              {/* Step 4: Payment */}
              {currentStep === 4 && (
                <>
                  <h3 className="step-title"><ShieldCheck size={18} /> Payment Summary</h3>
                  <div className="payment-summary" style={{margin: '0 0 20px 0'}}>
                    <div className="summary-row">
                      <span>Consultation Fee</span>
                      <span>₹{currentDoctor.fee.replace(/\D/g, '')}</span>
                    </div>
                    <div className="summary-row">
                      <span>Platform Fee</span>
                      <span>₹20</span>
                    </div>
                    <div className="summary-row total-row" style={{ marginTop: '10px', paddingTop: '10px', borderTop: '1px solid #e2e8f0', fontWeight: 'bold' }}>
                      <span>Total Amount</span>
                      <span>₹{(parseInt(currentDoctor.fee.replace(/\D/g, '')) + 20).toString()}</span>
                    </div>
                  </div>

                  <div className="modal-footer" style={{flexDirection: 'column', gap: '12px'}}>
                    <button 
                      className={`pay-btn ${isProcessing ? 'processing' : ''}`}
                      disabled={isProcessing}
                      onClick={handlePayment}
                      style={{ width: '100%', padding: '16px', background: '#16a34a', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '700', cursor: isProcessing ? 'wait' : 'pointer' }}
                    >
                      {isProcessing ? 'Processing Payment...' : 'Pay Securely & Confirm'}
                    </button>
                    <button className="modal-btn-back" style={{width: '100%', padding: '12px', background: 'transparent', border: 'none', color: '#64748b', fontWeight: '600', cursor: 'pointer' }} onClick={prevStep} disabled={isProcessing}>Back</button>
                  </div>
                </>
              )}

              {/* Step 5: Token Confirmation */}
              {currentStep === 5 && (
                <div style={{ textAlign: 'center', padding: '10px 0' }}>
                  <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                    <ShieldCheck size={32} color="#22c55e" />
                  </div>
                  <h2 style={{ fontSize: '1.4rem', color: '#0f172a', marginBottom: '8px' }}>Appointment Confirmed!</h2>
                  <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '24px' }}>Your digital token has been generated</p>

                  <div style={{ background: '#f8fafc', border: '1px solid #bfdbfe', borderRadius: '12px', padding: '24px', marginBottom: '24px' }}>
                    <p style={{ color: '#64748b', fontSize: '0.85rem', marginBottom: '4px' }}>Token Number</p>
                    <h1 style={{ fontSize: '3rem', color: '#2563EB', margin: '0 0 8px 0', lineHeight: '1' }}>65</h1>
                    <span style={{ display: 'inline-block', background: '#eff6ff', color: '#2563EB', fontSize: '0.75rem', fontWeight: '700', padding: '4px 12px', borderRadius: '20px', textTransform: 'uppercase' }}>Confirmed</span>
                  </div>

                  <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '16px', textAlign: 'left' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                      <h4 style={{ margin: 0, color: '#0f172a' }}>Live Queue Status</h4>
                      <span style={{ fontSize: '0.75rem', color: '#ef4444', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <span style={{ width: '6px', height: '6px', background: '#ef4444', borderRadius: '50%', display: 'inline-block' }}></span> Live
                      </span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <span style={{ fontSize: '0.85rem', color: '#64748b' }}>Queue Position</span>
                      <span style={{ fontSize: '0.85rem', fontWeight: '700', color: '#0f172a' }}>{queueAhead === 0 ? "It's your turn!" : `${queueAhead} ahead`}</span>
                    </div>
                    
                    <div style={{ height: '6px', background: '#e2e8f0', borderRadius: '4px', overflow: 'hidden', marginBottom: '16px' }}>
                      <div style={{ height: '100%', background: '#0f172a', width: `${Math.max(5, ((12 - queueAhead) / 12) * 100)}%`, transition: 'width 1s ease' }}></div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                        <Clock size={16} color="#A855F7" style={{ marginTop: '2px' }} />
                        <div>
                          <p style={{ fontSize: '0.75rem', color: '#64748b', margin: 0 }}>Est. Wait</p>
                          <p style={{ fontSize: '0.9rem', fontWeight: '700', color: '#0f172a', margin: 0 }}>{waitTime} mins</p>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                        <Users size={16} color="#F97316" style={{ marginTop: '2px' }} />
                        <div>
                          <p style={{ fontSize: '0.75rem', color: '#64748b', margin: 0 }}>Total Queue</p>
                          <p style={{ fontSize: '0.9rem', fontWeight: '700', color: '#0f172a', margin: 0 }}>13</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={closeModal} 
                    style={{ width: '100%', padding: '14px', marginTop: '20px', background: '#0f172a', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}
                  >
                    Done
                  </button>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

    </div>
  );
};
