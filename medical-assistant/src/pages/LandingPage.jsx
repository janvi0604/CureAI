import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mic, MicOff, Activity, Heart, Clock, Shield } from 'lucide-react';
import './LandingPage.css';

export const LandingPage = () => {
  const [symptoms, setSymptoms] = useState('');
  const [isListening, setIsListening] = useState(false);
  const navigate = useNavigate();

  const handleFindDoctor = () => {
    if (symptoms.trim()) {
      navigate('/doctors', { state: { symptoms: symptoms.trim() } });
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && symptoms.trim()) {
      handleFindDoctor();
    }
  };

  const handleVoiceToggle = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setSymptoms(prev => (prev ? prev + ' ' + transcript : transcript));
      };
      recognition.start();
    } else {
      alert("Voice recognition is not supported in this browser. Please use Chrome or Edge.");
    }
  };

  const quickSymptoms = ['Fever', 'Headache', 'Cough', 'Skin rash', 'Chest pain', 'Back pain'];

  const features = [
    {
      icon: <Activity size={28} className="feature-icon-svg" />,
      color: '#4A90D9',
      bg: '#EBF4FF',
      title: 'AI-Powered',
      desc: 'Smart specialist suggestions',
    },
    {
      icon: <Heart size={28} className="feature-icon-svg" />,
      color: '#22C55E',
      bg: '#F0FDF4',
      title: 'Affordable',
      desc: 'Best prices in your area',
    },
    {
      icon: <Clock size={28} className="feature-icon-svg" />,
      color: '#A855F7',
      bg: '#FAF5FF',
      title: 'Real-time Queue',
      desc: 'Know your wait time',
    },
    {
      icon: <Shield size={28} className="feature-icon-svg" />,
      color: '#F97316',
      bg: '#FFF7ED',
      title: 'Multilingual',
      desc: 'Multiple languages',
    },
  ];

  return (
    <div className="landing-page">
      {/* Main Hero Card */}
      <div className="landing-container">
        <div className="hero-card">
          <h1 className="hero-title">Find the Right Doctor, Instantly</h1>
          <p className="hero-subtitle">
            AI-powered recommendations based on your symptoms, location, and budget
          </p>

          {/* Symptom Input */}
          <div className="symptom-input-wrapper">
            <textarea
              className="symptom-textarea"
              placeholder="Describe symptoms, specialty (e.g. Dermatologist), or doctor's name..."
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={3}
            />
            <button
              className={`voice-btn ${isListening ? 'listening' : ''}`}
              onClick={handleVoiceToggle}
              title="Voice input"
            >
              {isListening ? <MicOff size={20} /> : <Mic size={20} />}
            </button>
          </div>

          {/* Quick symptom chips */}
          <div className="quick-chips">
            {quickSymptoms.map((s) => (
              <button
                key={s}
                className={`quick-chip ${symptoms.toLowerCase().includes(s.toLowerCase()) ? 'active' : ''}`}
                onClick={() => setSymptoms(prev => prev ? `${prev}, ${s}` : s)}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Find Doctor Button */}
          <button
            className="find-doctor-btn"
            onClick={handleFindDoctor}
            disabled={!symptoms.trim()}
          >
            Find Doctor
          </button>
        </div>

        {/* Feature Cards */}
        <div className="features-row">
          {features.map((f) => (
            <div key={f.title} className="feature-mini-card">
              <div className="feature-icon-circle" style={{ background: f.bg }}>
                <span style={{ color: f.color }}>{f.icon}</span>
              </div>
              <h3 className="feature-mini-title">{f.title}</h3>
              <p className="feature-mini-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
