import React from 'react';
import { Star, MapPin, Award, CheckCircle } from 'lucide-react';
import './ProfileHeader.css';

export const ProfileHeader = ({ doctor }) => {
  if (!doctor) return null;

  return (
    <div className="profile-header">
      <div className="profile-image-container">
        <img src={doctor.image} alt={doctor.name} className="profile-image" />
        {doctor.available && <span className="profile-status-badge">Available Now</span>}
      </div>
      
      <div className="profile-details">
        <div className="profile-title-wrapper">
          <h1 className="profile-name">{doctor.name}</h1>
          <CheckCircle className="verified-icon" size={20} />
        </div>
        <p className="profile-specialty">{doctor.specialty}</p>
        
        <div className="profile-stats">
          <div className="stat-item">
            <Star className="stat-icon star" size={18} fill="currentColor" />
            <div>
              <span className="stat-value">{doctor.rating}</span>
              <span className="stat-label">({doctor.reviews} Reviews)</span>
            </div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <Award className="stat-icon" size={18} />
            <div>
              <span className="stat-value">{doctor.experience}</span>
              <span className="stat-label">Experience</span>
            </div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <MapPin className="stat-icon" size={18} />
            <div>
              <span className="stat-value">{doctor.location}</span>
              <span className="stat-label">Clinic</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
