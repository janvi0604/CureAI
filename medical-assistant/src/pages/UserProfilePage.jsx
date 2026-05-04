import React, { useState, useEffect } from 'react';
import { User, Calendar, Clock, MapPin, CheckCircle } from 'lucide-react';
import './UserProfilePage.css';

export const UserProfilePage = () => {
  // Mock User Data
  const user = {
    name: "Amit Sharma",
    email: "amit.sharma@example.com",
    phone: "+91 98765 43210",
    dob: "1990-05-14",
    gender: "Male"
  };

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await fetch('http://localhost:5000/appointments');
        const data = await response.json();
        // Fallback to mock data if backend returns empty (for demo)
        if (data.appointments && data.appointments.length > 0) {
          setBookings(data.appointments);
        } else {
          setBookings([
            {
              id: "BK-1029",
              doctorName: "Dr. Rajesh Kumar",
              specialty: "General Physician",
              date: "Mon, April 20, 2026",
              time: "10:30 AM",
              clinic: "City Health Center",
              status: "Completed",
              fee: "₹300"
            },
            {
              id: "BK-0842",
              doctorName: "Dr. Sneha Patel",
              specialty: "Dermatologist",
              date: "Wed, March 11, 2026",
              time: "02:00 PM",
              clinic: "Skin Care Clinic",
              status: "Completed",
              fee: "₹500"
            }
          ]);
        }
      } catch (error) {
        console.error("Fetch bookings error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  return (
    <div className="user-profile-page">
      <div className="profile-container">
        
        {/* User Info Section */}
        <div className="user-info-card">
          <div className="user-avatar-large">
            <User size={48} />
          </div>
          <div className="user-details-text">
            <h2>{user.name}</h2>
            <p>{user.email} • {user.phone}</p>
            <div className="user-meta">
              <span><strong>DOB:</strong> {user.dob}</span>
              <span><strong>Gender:</strong> {user.gender}</span>
            </div>
          </div>
        </div>

        {/* Previous Bookings Section */}
        <div className="bookings-section">
          <h3 className="section-title">My Bookings</h3>
          
          <div className="bookings-list">
            {bookings.length > 0 ? (
              bookings.map(booking => (
                <div key={booking.id} className="booking-card">
                  <div className="booking-header">
                    <div>
                      <span className="booking-id">{booking.id}</span>
                      <h4 className="booking-doctor">{booking.doctorName}</h4>
                      <p className="booking-specialty">{booking.specialty}</p>
                    </div>
                    <div className="booking-status-badge">
                      <CheckCircle size={14} /> {booking.status}
                    </div>
                  </div>
                  
                  <div className="booking-details-grid">
                    <div className="booking-detail">
                      <Calendar size={16} />
                      <span>{booking.date}</span>
                    </div>
                    <div className="booking-detail">
                      <Clock size={16} />
                      <span>{booking.time}</span>
                    </div>
                    <div className="booking-detail">
                      <MapPin size={16} />
                      <span>{booking.clinic}</span>
                    </div>
                    <div className="booking-detail fee-detail">
                      <strong>Fee Paid:</strong> {booking.fee}
                    </div>
                  </div>
                  
                  <div className="booking-actions">
                    <button className="book-again-btn">Book Again</button>
                  </div>
                </div>
              ))
            ) : (
              <p className="no-bookings">You have no previous bookings.</p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
