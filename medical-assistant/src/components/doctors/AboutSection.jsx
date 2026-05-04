import React from 'react';
import { Card } from '../common/Card';
import './AboutSection.css';

export const AboutSection = ({ doctor }) => {
  if (!doctor) return null;

  return (
    <Card className="about-section">
      <h3 className="section-title">About Doctor</h3>
      <p className="about-text">{doctor.about}</p>
      
      <div className="specializations-container">
        <h4 className="subsection-title">Specializations</h4>
        <div className="tags-list">
          {doctor.specializations?.map((spec, index) => (
            <span key={index} className="tag">{spec}</span>
          ))}
        </div>
      </div>
      
      <div className="education-container">
        <h4 className="subsection-title">Education</h4>
        <ul className="education-list">
          {doctor.education?.map((edu, index) => (
            <li key={index} className="education-item">
              <span className="edu-degree">{edu.degree}</span>
              <span className="edu-institution">{edu.institution}</span>
              <span className="edu-year">{edu.year}</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
};
