import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Mail, Phone, Globe, MessageSquare } from 'lucide-react';
import './Footer.css';

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <Activity className="logo-icon" />
              <span className="logo-text">Cure<span className="text-primary"> AI</span></span>
            </Link>
            <p className="footer-description">
              AI-powered healthcare guidance and seamless doctor appointment booking platform for a healthier tomorrow.
            </p>
            <div className="social-links">
              <a href="#" aria-label="Mail"><Mail size={20} /></a>
              <a href="#" aria-label="Phone"><Phone size={20} /></a>
              <a href="#" aria-label="Globe"><Globe size={20} /></a>
              <a href="#" aria-label="Message"><MessageSquare size={20} /></a>
            </div>
          </div>

          <div className="footer-links">
            <h3 className="footer-title">For Patients</h3>
            <ul>
              <li><Link to="/doctors">Find a Doctor</Link></li>
              <li><Link to="/ai-chat">AI Health Assistant</Link></li>
              <li><Link to="/booking">Book Appointment</Link></li>
              <li><Link to="#">Patient Portal</Link></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3 className="footer-title">For Doctors</h3>
            <ul>
              <li><Link to="#">Join as a Doctor</Link></li>
              <li><Link to="#">Doctor Dashboard</Link></li>
              <li><Link to="#">Guidelines</Link></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3 className="footer-title">Company</h3>
            <ul>
              <li><Link to="#">About Us</Link></li>
              <li><Link to="#">Careers</Link></li>
              <li><Link to="#">Privacy Policy</Link></li>
              <li><Link to="#">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Cure AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
