import React, { useState, useMemo } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, SlidersHorizontal, Star, MapPin, Clock, Users, TrendingUp } from 'lucide-react';
import './DoctorListingPage.css';

/* ── Analysis Logic ── */
const analyzeQuery = (query = '') => {
  const q = query.toLowerCase();
  
  const categories = ['dermatologist', 'cardiologist', 'pediatrician', 'neurologist', 'physician', 'psychiatrist'];
  const matchedCategory = categories.find(c => q.includes(c));
  if (matchedCategory) {
    const formattedSpec = matchedCategory.charAt(0).toUpperCase() + matchedCategory.slice(1);
    return { type: 'category', specialty: formattedSpec };
  }

  if (q.includes('heart') || q.includes('chest')) return { type: 'symptoms', specialty: 'Cardiologist' };
  if (q.includes('skin') || q.includes('rash') || q.includes('acne') || q.includes('pimple')) return { type: 'symptoms', specialty: 'Dermatologist' };
  if (q.includes('headache') || q.includes('migraine') || q.includes('neuro')) return { type: 'symptoms', specialty: 'Neurologist' };
  if (q.includes('child') || q.includes('kid') || q.includes('infant')) return { type: 'symptoms', specialty: 'Pediatrician' };
  if (q.includes('mental') || q.includes('anxiety') || q.includes('depression')) return { type: 'symptoms', specialty: 'Psychiatrist' };
  
  return { type: 'general', specialty: 'General Physician' };
};

/* ── Doctor Generator ── */
const firstNames = ['Rajesh', 'Kunal', 'Neha', 'Amit', 'Pooja', 'Sarah', 'Vikram', 'Anjali', 'Arjun', 'Priya', 'Rohan', 'Sneha', 'Deepak', 'Kavita', 'Suresh'];
const lastNames = ['Kumar', 'Mehta', 'Verma', 'Patel', 'Singh', 'Wilson', 'Sharma', 'Gupta', 'Reddy', 'Rao', 'Deshmukh', 'Joshi', 'Kapoor'];
const clinics = ['City Health Center', 'Medanta Hospital', 'Apollo Clinic', 'Care Hospital', 'Lifeline Clinic', 'Max Healthcare', 'Sunrise Clinic'];

const generateDoctors = (specialty, count = 12) => {
  const docs = [];
  for (let i = 0; i < count; i++) {
    const fn = firstNames[i % firstNames.length];
    const ln = lastNames[(i * 3) % lastNames.length];
    
    // Randomize stats
    const rating = (4.0 + Math.random() * 0.9).toFixed(1);
    const fee = (200 + Math.floor(Math.random() * 8) * 100); // 200 to 900
    const distance = (0.5 + Math.random() * 9).toFixed(1); // 0.5 to 9.5 km
    const waitTime = Math.floor(5 + Math.random() * 40); // 5 to 45 mins
    const patients = Math.floor(1 + Math.random() * 8);
    const experience = Math.floor(5 + Math.random() * 20);
    
    docs.push({
      id: i + 1,
      name: `Dr. ${fn} ${ln}`,
      specialty: specialty,
      rating: parseFloat(rating),
      experience: `${experience} years`,
      reviews: Math.floor(Math.random() * 200),
      fee: fee.toString(),
      distanceNum: parseFloat(distance),
      distance: `${distance} km`,
      patients: patients,
      waitTimeNum: waitTime,
      waitTime: `${waitTime} mins`,
      clinic: clinics[i % clinics.length],
      nextSlot: `${Math.floor(8 + Math.random() * 8)}:00 ${Math.random() > 0.5 ? 'AM' : 'PM'}`,
      image: `https://i.pravatar.cc/150?u=${specialty}${i}`, // Random avatar based on specialty and index
    });
  }
  return docs;
};

export const DoctorListingPage = () => {
  const location = useLocation();
  const query = location.state?.symptoms || '';
  
  const analysis = analyzeQuery(query);
  const contextTitle = analysis.specialty;

  // Use useMemo to generate list once per specialty
  const allDoctorsData = useMemo(() => generateDoctors(analysis.specialty, 15), [analysis.specialty]);

  // Filters State
  const [showFilters, setShowFilters] = useState(false);
  const [maxFee, setMaxFee] = useState(1000);
  const [maxDistance, setMaxDistance] = useState(10);
  const [maxWaitTime, setMaxWaitTime] = useState(60);

  // Apply filters & Calculate Match Score
  const filteredAndScored = useMemo(() => {
    let filtered = allDoctorsData.filter(doc => 
      parseFloat(doc.fee) <= maxFee &&
      doc.distanceNum <= maxDistance &&
      doc.waitTimeNum <= maxWaitTime
    );

    filtered = filtered.map(doc => {
      let score = 50; // base score since they all match specialty now
      score += Math.max(0, 10 - doc.distanceNum) * 2; // closer = better score
      score += (doc.rating - 4.0) * 15; // higher rating = better score
      score += Math.max(0, 45 - doc.waitTimeNum) * 0.5; // less wait = better score
      
      score = Math.min(Math.round(score), 98);
      return { ...doc, matchScore: score };
    });

    // Sort descending by score
    filtered.sort((a, b) => b.matchScore - a.matchScore);
    
    // Assign ranks
    return filtered.map((doc, idx) => ({ ...doc, rank: idx + 1 }));
  }, [allDoctorsData, maxFee, maxDistance, maxWaitTime]);

  const bestDoctor = filteredAndScored[0];
  const otherDoctors = filteredAndScored.slice(1);

  return (
    <div className="doctor-listing-page">
      {/* Top Bar */}
      <div className="listing-topbar">
        <div className="topbar-inner">
          <Link to="/" className="back-link">
            <ArrowLeft size={18} />
            <span>Back</span>
          </Link>
          <div className="topbar-right">
            <select className="language-selector-nav">
              <option value="en">English</option>
              <option value="hi">Hindi (हिंदी)</option>
              <option value="pa">Punjabi (ਪੰਜਾਬੀ)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Context Header */}
      <div className="listing-context">
        <h1 className="context-specialty">{contextTitle}</h1>
        {query && <p className="context-symptoms">Based on: "{query}"</p>}
        
        <div className="context-actions">
          <button 
            className={`topbar-btn ${showFilters ? 'active-filter' : ''}`}
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal size={14} /> Filters
          </button>
          <button className="topbar-btn"><Calendar size={14} /> My Bookings</button>
        </div>

        {/* Filter Section */}
        {showFilters && (
          <div className="filter-panel">
            <div className="filter-group">
              <label>Max Fee: ₹{maxFee}</label>
              <input type="range" min="200" max="1000" step="100" value={maxFee} onChange={(e) => setMaxFee(e.target.value)} />
            </div>
            <div className="filter-group">
              <label>Max Distance: {maxDistance} km</label>
              <input type="range" min="1" max="10" step="1" value={maxDistance} onChange={(e) => setMaxDistance(e.target.value)} />
            </div>
            <div className="filter-group">
              <label>Max Wait Time: {maxWaitTime} mins</label>
              <input type="range" min="10" max="60" step="5" value={maxWaitTime} onChange={(e) => setMaxWaitTime(e.target.value)} />
            </div>
          </div>
        )}
      </div>

      <div className="listing-content">
        {!bestDoctor ? (
          <div className="no-results-msg">No doctors match your current filters. Please adjust the filters.</div>
        ) : (
          <>
            {/* ── Best Option Card (Blue) ── */}
            <div className="best-option-card">
              <div className="best-option-header">
                <Users size={18} />
                <span>Best Option for You</span>
              </div>

              <div className="best-doctor-row">
                <img src={bestDoctor.image} alt={bestDoctor.name} className="best-doctor-img" />
                <div>
                  <h2 className="best-doctor-name">{bestDoctor.name}</h2>
                  <p className="best-doctor-specialty">{bestDoctor.specialty}</p>
                  <div className="best-rating">
                    <Star size={14} fill="#F59E0B" color="#F59E0B" />
                    <span>{bestDoctor.rating}</span>
                  </div>
                </div>
              </div>

              <div className="best-stats-grid">
                <div className="best-stat">
                  <span className="stat-label"><MapPin size={12} /> Distance</span>
                  <span className="stat-value">{bestDoctor.distance}</span>
                </div>
                <div className="best-stat">
                  <span className="stat-label">₹ Fee</span>
                  <span className="stat-value">₹{bestDoctor.fee}</span>
                </div>
                <div className="best-stat">
                  <span className="stat-label"><Clock size={12} /> Wait Time</span>
                  <span className="stat-value">{bestDoctor.waitTime}</span>
                </div>
                <div className="best-stat">
                  <span className="stat-label"><Users size={12} /> Availability</span>
                  <span className="stat-value">{bestDoctor.nextSlot}</span>
                </div>
              </div>

              <div className="best-why">
                <p className="why-label">Why this is your best match:</p>
                <p className="why-text">Highest match score ({bestDoctor.matchScore}%) based on your preferences and location.</p>
              </div>

              <Link to={`/doctors/${bestDoctor.id}`} state={{ doctor: bestDoctor }} className="book-best-btn">
                Book Appointment with {bestDoctor.name}
              </Link>
            </div>

            {/* ── Other Doctors Grid ── */}
            <div className="other-doctors-grid">
              {otherDoctors.map((doc) => (
                <div key={doc.id} className="other-doctor-card">
                  <div className="rank-badge">#{doc.rank} Recommended</div>

                  <div className="other-doctor-top">
                    <img src={doc.image} alt={doc.name} className="other-doctor-img" />
                    <div>
                      <h3 className="other-doctor-name">{doc.name}</h3>
                      <p className="other-doctor-spec">{doc.specialty}</p>
                      <div className="other-rating">
                        <Star size={13} fill="#F59E0B" color="#F59E0B" />
                        <span>{doc.rating} ({doc.experience})</span>
                      </div>
                      <p className="other-reviews">💬 {doc.reviews} reviews</p>
                    </div>
                  </div>

                  <div className="match-score-row">
                    <div className="match-score-label">
                      <span>Match Score</span>
                    </div>
                    <div className="match-score-right">
                      <TrendingUp size={14} className="trend-up" />
                      <span className="match-pct">{doc.matchScore}%</span>
                    </div>
                  </div>
                  <div className="match-bar-track">
                    <div className="match-bar-fill" style={{ width: `${doc.matchScore}%` }}></div>
                  </div>

                  <div className="other-stats">
                    <span className="other-stat green">₹ {doc.fee}</span>
                    <span className="other-stat blue"><MapPin size={12} /> {doc.distance}</span>
                    <span className="other-stat orange"><Users size={12} /> {doc.patients} patients</span>
                    <span className="other-stat purple"><Clock size={12} /> {doc.waitTime}</span>
                  </div>

                  <p className="other-clinic">{doc.clinic}</p>
                  <p className="other-next">Next: {doc.nextSlot}</p>

                  <div className="other-card-actions">
                    <Link to={`/doctors/${doc.id}`} state={{ doctor: doc }} className="view-details-btn">View Details</Link>
                    <Link to={`/doctors/${doc.id}`} state={{ doctor: doc }} className="book-now-btn">Book Appointment</Link>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
