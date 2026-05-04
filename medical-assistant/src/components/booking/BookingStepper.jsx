import React, { useState } from 'react';
import { Check, ChevronRight } from 'lucide-react';
import { Button } from '../common/Button';
import { Input } from '../common/Input';
import { Card } from '../common/Card';
import './BookingStepper.css';

export const BookingStepper = ({ doctor, initialDate, initialTime }) => {
  const [currentStep, setCurrentStep] = useState(initialDate ? 2 : 1);
  const [formData, setFormData] = useState({
    patientName: '',
    email: '',
    phone: '',
    reason: '',
  });

  const steps = [
    { id: 1, title: 'Select Date & Time' },
    { id: 2, title: 'Patient Details' },
    { id: 3, title: 'Confirmation' }
  ];

  const handleNext = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="booking-stepper">
      <div className="stepper-header">
        {steps.map((step, index) => (
          <React.Fragment key={step.id}>
            <div className={`step-item ${currentStep >= step.id ? 'active' : ''} ${currentStep > step.id ? 'completed' : ''}`}>
              <div className="step-circle">
                {currentStep > step.id ? <Check size={16} /> : step.id}
              </div>
              <span className="step-title desktop-only">{step.title}</span>
            </div>
            {index < steps.length - 1 && (
              <div className={`step-line ${currentStep > step.id ? 'active' : ''}`}></div>
            )}
          </React.Fragment>
        ))}
      </div>

      <Card className="step-content">
        {currentStep === 1 && (
          <div className="step-1">
            <h3 className="step-heading">Select Date & Time</h3>
            <p className="step-desc">Please choose a suitable time slot for your appointment.</p>
            {/* Calendar component would go here or be passed via props/children. 
                For this stepper component standalone, we show a simplified version */}
            <div className="selected-slot-display">
              <p>You have selected:</p>
              <h4>{initialDate ? new Date(initialDate).toLocaleDateString() : 'No date selected'} at {initialTime || 'No time selected'}</h4>
            </div>
            <div className="step-actions right">
              <Button onClick={handleNext} disabled={!initialDate || !initialTime}>Continue</Button>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="step-2">
            <h3 className="step-heading">Patient Details</h3>
            <p className="step-desc">Enter your information to confirm the appointment.</p>
            
            <form className="patient-form" onSubmit={(e) => { e.preventDefault(); handleNext(); }}>
              <Input 
                label="Full Name" 
                name="patientName"
                placeholder="John Doe" 
                value={formData.patientName}
                onChange={handleChange}
                required
              />
              <div className="form-row">
                <Input 
                  label="Email Address" 
                  name="email"
                  type="email" 
                  placeholder="john@example.com" 
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                <Input 
                  label="Phone Number" 
                  name="phone"
                  placeholder="+1 (555) 000-0000" 
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
              <Input 
                label="Reason for Visit (Optional)" 
                name="reason"
                placeholder="Briefly describe your symptoms" 
                value={formData.reason}
                onChange={handleChange}
              />
              
              <div className="step-actions between">
                <Button variant="outline" onClick={handleBack} type="button">Back</Button>
                <Button type="submit">Review Booking</Button>
              </div>
            </form>
          </div>
        )}

        {currentStep === 3 && (
          <div className="step-3">
            <div className="success-icon-wrapper">
              <Check size={48} className="success-icon" />
            </div>
            <h3 className="step-heading text-center">Booking Confirmed!</h3>
            <p className="step-desc text-center">Your appointment has been successfully scheduled.</p>
            
            <div className="booking-summary">
              <div className="summary-row">
                <span className="summary-label">Doctor</span>
                <span className="summary-value">{doctor?.name || 'Dr. Sarah Wilson'}</span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Date & Time</span>
                <span className="summary-value">
                  {initialDate ? new Date(initialDate).toLocaleDateString() : 'Today'}, {initialTime || '10:00 AM'}
                </span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Patient</span>
                <span className="summary-value">{formData.patientName || 'John Doe'}</span>
              </div>
            </div>

            <div className="step-actions center">
              <Button href="/" variant="primary">Return Home</Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};
