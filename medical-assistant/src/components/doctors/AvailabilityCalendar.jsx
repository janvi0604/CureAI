import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { Card } from '../common/Card';
import './AvailabilityCalendar.css';

export const AvailabilityCalendar = ({ onSelectSlot }) => {
  const [selectedDate, setSelectedDate] = useState(0); // Index of day
  const [selectedSlot, setSelectedSlot] = useState(null);

  // Mock data for next 7 days
  const days = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return {
      date: d.getDate(),
      day: d.toLocaleDateString('en-US', { weekday: 'short' }),
      fullDate: d.toISOString()
    };
  });

  const slots = {
    morning: ['09:00 AM', '09:30 AM', '10:00 AM', '11:00 AM'],
    afternoon: ['12:30 PM', '02:00 PM', '03:30 PM', '04:00 PM'],
    evening: ['05:00 PM', '06:30 PM']
  };

  const handleSlotClick = (time) => {
    setSelectedSlot(time);
    if (onSelectSlot) {
      onSelectSlot({ date: days[selectedDate].fullDate, time });
    }
  };

  return (
    <Card className="availability-calendar">
      <div className="calendar-header">
        <h3 className="calendar-title">
          <CalendarIcon size={20} className="calendar-icon" />
          Availability
        </h3>
      </div>

      <div className="date-selector">
        <button className="nav-btn"><ChevronLeft size={20} /></button>
        <div className="days-container">
          {days.map((d, index) => (
            <button 
              key={index} 
              className={`day-btn ${selectedDate === index ? 'active' : ''}`}
              onClick={() => {
                setSelectedDate(index);
                setSelectedSlot(null);
              }}
            >
              <span className="day-name">{d.day}</span>
              <span className="day-number">{d.date}</span>
            </button>
          ))}
        </div>
        <button className="nav-btn"><ChevronRight size={20} /></button>
      </div>

      <div className="time-slots-container">
        <div className="time-section">
          <h4 className="time-label">Morning</h4>
          <div className="slots-grid">
            {slots.morning.map((time) => (
              <button 
                key={time} 
                className={`slot-btn ${selectedSlot === time ? 'active' : ''}`}
                onClick={() => handleSlotClick(time)}
              >
                {time}
              </button>
            ))}
          </div>
        </div>

        <div className="time-section">
          <h4 className="time-label">Afternoon</h4>
          <div className="slots-grid">
            {slots.afternoon.map((time) => (
              <button 
                key={time} 
                className={`slot-btn ${selectedSlot === time ? 'active' : ''}`}
                onClick={() => handleSlotClick(time)}
              >
                {time}
              </button>
            ))}
          </div>
        </div>

        <div className="time-section">
          <h4 className="time-label">Evening</h4>
          <div className="slots-grid">
            {slots.evening.map((time) => (
              <button 
                key={time} 
                className={`slot-btn ${selectedSlot === time ? 'active' : ''}`}
                onClick={() => handleSlotClick(time)}
              >
                {time}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
};
