import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, Video, MapPin } from 'lucide-react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import './DoctorCard.css';

export const DoctorCard = ({ doctor }) => {
  const { id, name, specialty, rating, reviews, image, available, location, fee } = doctor;

  return (
    <Card hoverable className="doctor-card">
      <div className="doctor-card-header">
        <div className="doctor-image-wrapper">
          <img src={image} alt={name} className="doctor-image" />
          {available && <span className="status-badge available">Live</span>}
        </div>
        <div className="doctor-info">
          <h3 className="doctor-name">{name}</h3>
          <p className="doctor-specialty">{specialty}</p>
          <div className="doctor-rating">
            <Star size={16} className="star-icon" fill="currentColor" />
            <span className="rating-score">{rating}</span>
            <span className="rating-count">({reviews} reviews)</span>
          </div>
        </div>
      </div>

      <div className="doctor-card-body">
        <div className="info-row">
          <MapPin size={16} className="info-icon" />
          <span>{location}</span>
        </div>
        <div className="info-row">
          <Clock size={16} className="info-icon" />
          <span>Next Available: Today</span>
        </div>
        <div className="info-row">
          <Video size={16} className="info-icon" />
          <span>Video Consultation</span>
        </div>
      </div>

      <div className="doctor-card-footer">
        <div className="doctor-fee">
          <span className="fee-label">Consultation Fee</span>
          <span className="fee-amount">{fee}</span>
        </div>
        <Link to={`/doctors/${id}`}>
          <Button variant="primary" fullWidth>Book Appointment</Button>
        </Link>
      </div>
    </Card>
  );
};
