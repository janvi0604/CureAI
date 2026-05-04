import React from 'react';
import { Search, Filter } from 'lucide-react';
import { Card } from '../common/Card';
import './FilterSidebar.css';

export const FilterSidebar = () => {
  const specialties = ['Cardiologist', 'Dermatologist', 'Neurologist', 'Pediatrician', 'Psychiatrist', 'General Physician'];
  const availability = ['Available Today', 'Available Tomorrow', 'Next 7 Days'];

  return (
    <Card className="filter-sidebar">
      <div className="filter-header">
        <h3 className="filter-title">
          <Filter size={20} className="filter-icon" />
          Filters
        </h3>
      </div>

      <div className="filter-section">
        <h4 className="filter-subtitle">Search</h4>
        <div className="search-input-wrapper">
          <Search size={18} className="search-icon" />
          <input type="text" placeholder="Search doctors, specialties..." className="search-input" />
        </div>
      </div>

      <div className="filter-section">
        <h4 className="filter-subtitle">Specialty</h4>
        <div className="checkbox-list">
          {specialties.map((specialty, index) => (
            <label key={index} className="checkbox-label">
              <input type="checkbox" className="custom-checkbox" />
              <span>{specialty}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h4 className="filter-subtitle">Availability</h4>
        <div className="radio-list">
          {availability.map((time, index) => (
            <label key={index} className="radio-label">
              <input type="radio" name="availability" className="custom-radio" />
              <span>{time}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h4 className="filter-subtitle">Consultation Fee</h4>
        <input type="range" min="0" max="500" defaultValue="200" className="range-slider" />
        <div className="range-labels">
          <span>$0</span>
          <span>$500+</span>
        </div>
      </div>
    </Card>
  );
};
