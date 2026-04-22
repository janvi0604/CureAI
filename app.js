// DOCTOR DATA (based on the user provided list)
const doctorData = [
  // General Physician
  { id: 1, name: "Dr. Rajesh Sharma", specialty: "General Physician", rating: 4.8, distance: 1.2, fee: 500, wait: "15 min", img: "doctor_avatar.png" },
  { id: 2, name: "Dr. Neha Verma", specialty: "General Physician", rating: 4.7, distance: 2.5, fee: 400, wait: "20 min", img: "doctor_avatar.png" },
  { id: 3, name: "Dr. Amit Patel", specialty: "General Physician", rating: 4.9, distance: 0.8, fee: 600, wait: "10 min", img: "doctor_avatar.png" },
  { id: 4, name: "Dr. Kunal Mehta", specialty: "General Physician", rating: 4.6, distance: 3.1, fee: 300, wait: "30 min", img: "doctor_avatar.png" },
  { id: 5, name: "Dr. Pooja Singh", specialty: "General Physician", rating: 4.8, distance: 1.5, fee: 450, wait: "25 min", img: "doctor_avatar.png" },
  { id: 6, name: "Dr. Rakesh Gupta", specialty: "General Physician", rating: 4.7, distance: 4.2, fee: 350, wait: "40 min", img: "doctor_avatar.png" },
  
  // Neurologist
  { id: 7, name: "Dr. Ankit Mehta", specialty: "Neurologist", rating: 4.9, distance: 2.1, fee: 1000, wait: "45 min", img: "doctor_avatar.png" },
  { id: 8, name: "Dr. Priya Singh", specialty: "Neurologist", rating: 4.8, distance: 3.5, fee: 800, wait: "30 min", img: "doctor_avatar.png" },
  { id: 9, name: "Dr. Rohit Kapoor", specialty: "Neurologist", rating: 4.7, distance: 1.8, fee: 900, wait: "20 min", img: "doctor_avatar.png" },
  { id: 10, name: "Dr. Nitin Arora", specialty: "Neurologist", rating: 4.6, distance: 5.2, fee: 700, wait: "60 min", img: "doctor_avatar.png" },
  { id: 11, name: "Dr. Sakshi Jain", specialty: "Neurologist", rating: 4.8, distance: 2.8, fee: 850, wait: "35 min", img: "doctor_avatar.png" },
  { id: 12, name: "Dr. Deepak Verma", specialty: "Neurologist", rating: 4.9, distance: 0.5, fee: 1000, wait: "10 min", img: "doctor_avatar.png" },

  // Cardiologist
  { id: 13, name: "Dr. Vivek Gupta", specialty: "Cardiologist", rating: 4.9, distance: 1.0, fee: 1200, wait: "15 min", img: "doctor_avatar.png" },
  { id: 14, name: "Dr. Karan Malhotra", specialty: "Cardiologist", rating: 4.8, distance: 2.2, fee: 1000, wait: "30 min", img: "doctor_avatar.png" },
  { id: 15, name: "Dr. Pooja Arora", specialty: "Cardiologist", rating: 4.7, distance: 4.5, fee: 900, wait: "45 min", img: "doctor_avatar.png" },
  { id: 16, name: "Dr. Saurabh Bansal", specialty: "Cardiologist", rating: 4.6, distance: 3.8, fee: 850, wait: "20 min", img: "doctor_avatar.png" },
  { id: 17, name: "Dr. Nikhil Khanna", specialty: "Cardiologist", rating: 4.8, distance: 5.0, fee: 1100, wait: "40 min", img: "doctor_avatar.png" },
  { id: 18, name: "Dr. Mehul Shah", specialty: "Cardiologist", rating: 4.9, distance: 0.3, fee: 1500, wait: "5 min", img: "doctor_avatar.png" },

  // Orthopedic
  { id: 19, name: "Dr. Sandeep Yadav", specialty: "Orthopedic", rating: 4.7, distance: 1.5, fee: 600, wait: "20 min", img: "doctor_avatar.png" },
  { id: 20, name: "Dr. Rahul Bansal", specialty: "Orthopedic", rating: 4.8, distance: 2.8, fee: 700, wait: "15 min", img: "doctor_avatar.png" },
  { id: 21, name: "Dr. Meena Joshi", specialty: "Orthopedic", rating: 4.6, distance: 4.0, fee: 500, wait: "30 min", img: "doctor_avatar.png" },
  { id: 22, name: "Dr. Akshay Jain", specialty: "Orthopedic", rating: 4.9, distance: 1.2, fee: 800, wait: "10 min", img: "doctor_avatar.png" },
  { id: 23, name: "Dr. Vikas Chauhan", specialty: "Orthopedic", rating: 4.7, distance: 3.5, fee: 650, wait: "45 min", img: "doctor_avatar.png" },
  { id: 24, name: "Dr. Tarun Verma", specialty: "Orthopedic", rating: 4.8, distance: 2.0, fee: 750, wait: "25 min", img: "doctor_avatar.png" },

  // Dentist
  { id: 25, name: "Dr. Ritu Agarwal", specialty: "Dentist", rating: 4.8, distance: 0.8, fee: 300, wait: "5 min", img: "doctor_avatar.png" },
  { id: 26, name: "Dr. Nikhil Jain", specialty: "Dentist", rating: 4.7, distance: 1.5, fee: 400, wait: "15 min", img: "doctor_avatar.png" },
  { id: 27, name: "Dr. Sneha Kapoor", specialty: "Dentist", rating: 4.6, distance: 3.2, fee: 250, wait: "20 min", img: "doctor_avatar.png" },
  { id: 28, name: "Dr. Aditi Sharma", specialty: "Dentist", rating: 4.9, distance: 2.1, fee: 500, wait: "10 min", img: "doctor_avatar.png" },
  { id: 29, name: "Dr. Varun Batra", specialty: "Dentist", rating: 4.8, distance: 4.5, fee: 350, wait: "30 min", img: "doctor_avatar.png" },
  { id: 30, name: "Dr. Pankaj Mittal", specialty: "Dentist", rating: 4.7, distance: 1.2, fee: 450, wait: "10 min", img: "doctor_avatar.png" },

  // Pediatrician
  { id: 31, name: "Dr. Anjali Gupta", specialty: "Pediatrician", rating: 4.9, distance: 1.0, fee: 600, wait: "10 min", img: "doctor_avatar.png" },
  { id: 32, name: "Dr. Mohit Arora", specialty: "Pediatrician", rating: 4.8, distance: 2.5, fee: 500, wait: "20 min", img: "doctor_avatar.png" },
  { id: 33, name: "Dr. Kavita Sharma", specialty: "Pediatrician", rating: 4.7, distance: 3.8, fee: 400, wait: "30 min", img: "doctor_avatar.png" },
  { id: 34, name: "Dr. Rohan Mehta", specialty: "Pediatrician", rating: 4.6, distance: 5.2, fee: 350, wait: "45 min", img: "doctor_avatar.png" },
  { id: 35, name: "Dr. Shreya Kapoor", specialty: "Pediatrician", rating: 4.8, distance: 2.1, fee: 550, wait: "15 min", img: "doctor_avatar.png" },
  { id: 36, name: "Dr. Deepika Nair", specialty: "Pediatrician", rating: 4.9, distance: 1.5, fee: 700, wait: "10 min", img: "doctor_avatar.png" },

  // Ophthalmologist
  { id: 37, name: "Dr. Deepak Verma", specialty: "Ophthalmologist", rating: 4.8, distance: 2.0, fee: 600, wait: "15 min", img: "doctor_avatar.png" },
  { id: 38, name: "Dr. Riya Shah", specialty: "Ophthalmologist", rating: 4.7, distance: 1.2, fee: 500, wait: "20 min", img: "doctor_avatar.png" },
  { id: 39, name: "Dr. Arjun Nair", specialty: "Ophthalmologist", rating: 4.9, distance: 3.5, fee: 700, wait: "10 min", img: "doctor_avatar.png" },
  { id: 40, name: "Dr. Keshav Sharma", specialty: "Ophthalmologist", rating: 4.6, distance: 4.2, fee: 450, wait: "30 min", img: "doctor_avatar.png" },
  { id: 41, name: "Dr. Meera Iyer", specialty: "Ophthalmologist", rating: 4.8, distance: 1.8, fee: 550, wait: "25 min", img: "doctor_avatar.png" },

  // Dermatologist
  { id: 42, name: "Dr. Simran Kaur", specialty: "Dermatologist", rating: 4.9, distance: 1.1, fee: 800, wait: "10 min", img: "doctor_avatar.png" },
  { id: 43, name: "Dr. Akash Mehta", specialty: "Dermatologist", rating: 4.8, distance: 2.6, fee: 700, wait: "20 min", img: "doctor_avatar.png" },
  { id: 44, name: "Dr. Poonam Gupta", specialty: "Dermatologist", rating: 4.7, distance: 4.0, fee: 600, wait: "30 min", img: "doctor_avatar.png" },
  { id: 45, name: "Dr. Riya Kapoor", specialty: "Dermatologist", rating: 4.6, distance: 5.5, fee: 500, wait: "45 min", img: "doctor_avatar.png" },
  { id: 46, name: "Dr. Harshit Jain", specialty: "Dermatologist", rating: 4.8, distance: 3.2, fee: 750, wait: "15 min", img: "doctor_avatar.png" },
  { id: 47, name: "Dr. Nisha Arora", specialty: "Dermatologist", rating: 4.9, distance: 1.5, fee: 900, wait: "10 min", img: "doctor_avatar.png" },

  // ENT
  { id: 48, name: "Dr. Harsh Vardhan", specialty: "ENT Specialist", rating: 4.8, distance: 1.0, fee: 600, wait: "15 min", img: "doctor_avatar.png" },
  { id: 49, name: "Dr. Sonia Khanna", specialty: "ENT Specialist", rating: 4.7, distance: 2.2, fee: 500, wait: "20 min", img: "doctor_avatar.png" },
  { id: 50, name: "Dr. Aditya Singh", specialty: "ENT Specialist", rating: 4.9, distance: 3.8, fee: 700, wait: "10 min", img: "doctor_avatar.png" },
  { id: 51, name: "Dr. Vivek Arora", specialty: "ENT Specialist", rating: 4.6, distance: 5.0, fee: 400, wait: "30 min", img: "doctor_avatar.png" },
  { id: 52, name: "Dr. Nitin Gupta", specialty: "ENT Specialist", rating: 4.8, distance: 1.5, fee: 550, wait: "25 min", img: "doctor_avatar.png" },
  { id: 53, name: "Dr. Kunal Sharma", specialty: "ENT Specialist", rating: 4.7, distance: 4.5, fee: 450, wait: "40 min", img: "doctor_avatar.png" }
];

// NAV SCROLL EFFECT
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// SYMPTOM ANALYSIS LOGIC
function setSymptom(text) {
  document.getElementById('symptomInput').value = text;
}

function analyzeSymptoms() {
  const input = document.getElementById('symptomInput').value.toLowerCase();
  if (!input.trim()) return;

  const analyzeBtn = document.getElementById('analyzeBtn');
  analyzeBtn.innerHTML = '<div class="ai-pulse"></div> Analyzing...';
  analyzeBtn.disabled = true;

  setTimeout(() => {
    let result = {
      conditions: [],
      specialists: [],
      urgency: "Scheduled"
    };

    if (input.includes('fever') || input.includes('cold') || input.includes('cough')) {
      result.conditions.push({ name: "Common Flu / Viral Fever", match: 95, severity: "Low" });
      result.conditions.push({ name: "Bronchitis", match: 40, severity: "Medium" });
      result.specialists.push("General Physician");
    }
    
    if (input.includes('headache') || input.includes('migraine') || input.includes('dizzy')) {
      result.conditions.push({ name: "Migraine Attack", match: 88, severity: "Medium" });
      result.conditions.push({ name: "Tension Headache", match: 65, severity: "Low" });
      result.specialists.push("Neurologist");
    }

    if (input.includes('chest') || input.includes('heart') || input.includes('breath')) {
      result.conditions.push({ name: "Angina / Heart Issue", match: 70, severity: "High" });
      result.conditions.push({ name: "Asthma Flare-up", match: 50, severity: "High" });
      result.specialists.push("Cardiologist");
      result.urgency = "Urgent Care Recommended";
    }

    if (input.includes('back') || input.includes('joint') || input.includes('bone') || input.includes('pain')) {
      result.conditions.push({ name: "Muscle Strain", match: 90, severity: "Low" });
      result.conditions.push({ name: "Disc Herniation", match: 30, severity: "Medium" });
      result.specialists.push("Orthopedic");
    }

    if (input.includes('skin') || input.includes('rash') || input.includes('itch')) {
      result.conditions.push({ name: "Dermatitis", match: 85, severity: "Low" });
      result.conditions.push({ name: "Allergic Reaction", match: 60, severity: "Medium" });
      result.specialists.push("Dermatologist");
    }

    if (input.includes('eye') || input.includes('vision') || input.includes('blurred')) {
      result.conditions.push({ name: "Conjunctivitis", match: 75, severity: "Low" });
      result.conditions.push({ name: "Refractive Error", match: 40, severity: "Low" });
      result.specialists.push("Ophthalmologist");
    }

    // Default if no match
    if (result.conditions.length === 0) {
      result.conditions.push({ name: "Unspecified Condition", match: 100, severity: "Unknown" });
      result.specialists.push("General Physician");
    }

    showAnalysis(result);
    analyzeBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="white"/></svg> Analyze with AI';
    analyzeBtn.disabled = false;
  }, 1500);
}

function showAnalysis(data) {
  const section = document.getElementById('analysisSection');
  const condList = document.getElementById('conditionsList');
  const specList = document.getElementById('specialistsList');
  const banner = document.getElementById('urgencyBanner');
  const findBtn = document.getElementById('findDoctorsBtn');

  condList.innerHTML = '';
  data.conditions.forEach(c => {
    condList.innerHTML += `
      <div class="condition-item">
        <div class="cond-header">
          <span class="cond-name">${c.name}</span>
          <span class="cond-match">${c.match}% Match</span>
        </div>
        <div class="match-bar">
          <div class="match-fill" style="width: ${c.match}%"></div>
        </div>
      </div>
    `;
  });

  specList.innerHTML = '';
  data.specialists.forEach(s => {
    specList.innerHTML += `
      <div class="spec-rec">
        <div class="spec-name">Consult a ${s}</div>
        <div class="spec-condition" style="color:#00D4FF">Priority: High</div>
      </div>
    `;
  });

  banner.className = 'urgency-banner ' + (data.urgency.includes('Urgent') ? 'urgent' : 'normal');
  banner.innerHTML = `<strong>Status:</strong> ${data.urgency}`;
  banner.style.display = 'block';
  banner.style.padding = '20px';
  banner.style.borderRadius = '12px';
  banner.style.marginTop = '40px';
  banner.style.textAlign = 'center';
  banner.style.background = data.urgency.includes('Urgent') ? 'rgba(255, 50, 50, 0.1)' : 'rgba(0, 212, 255, 0.1)';
  banner.style.border = '1px solid ' + (data.urgency.includes('Urgent') ? '#ff3232' : '#00D4FF');

  // Update find doctors link
  if (data.specialists.length > 0) {
    const s = data.specialists[0].toLowerCase();
    let slug = 'general';
    if (s.includes('neuro')) slug = 'neuro';
    if (s.includes('cardio')) slug = 'cardio';
    if (s.includes('ortho')) slug = 'ortho';
    if (s.includes('dentist')) slug = 'dental';
    if (s.includes('derma')) slug = 'derma';
    if (s.includes('eye')) slug = 'eye';
    findBtn.href = `doctors.html?specialty=${slug}`;
  }

  section.style.display = 'block';
  section.scrollIntoView({ behavior: 'smooth' });
}

// DOCTORS PAGE FILTERING
let activeRating = 0;

function updateFeeDisplay(val) {
  document.getElementById('feeDisplay').innerText = val;
}

function setRating(val, btn) {
  activeRating = val;
  document.querySelectorAll('.rating-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  filterDoctors();
}

function filterDoctors() {
  const search = document.getElementById('searchInput')?.value.toLowerCase() || "";
  const spec = document.querySelector('input[name="spec"]:checked')?.value || "all";
  const fee = document.getElementById('feeRange')?.value || 1000;
  const avail = document.getElementById('availToday')?.checked || false;
  const sort = document.getElementById('sortSelect')?.value || "rating";

  let filtered = doctorData.filter(d => {
    const matchSearch = d.name.toLowerCase().includes(search);
    const matchSpec = spec === "all" || d.specialty === spec;
    const matchFee = d.fee <= fee;
    const matchRating = d.rating >= activeRating;
    return matchSearch && matchSpec && matchFee && matchRating;
  });

  // Sorting
  if (sort === "rating") filtered.sort((a, b) => b.rating - a.rating);
  if (sort === "fee") filtered.sort((a, b) => a.fee - b.fee);
  if (sort === "distance") filtered.sort((a, b) => a.distance - b.distance);

  renderDoctors(filtered);
}

function renderDoctors(data = doctorData) {
  const grid = document.getElementById('doctorsGrid');
  if (!grid) return;

  const count = document.getElementById('resultsCount');
  count.innerText = `${data.length} doctors found`;

  const noRes = document.getElementById('noResults');
  if (data.length === 0) {
    grid.style.display = 'none';
    noRes.style.display = 'block';
  } else {
    grid.style.display = 'grid';
    noRes.style.display = 'none';
    grid.innerHTML = data.map(d => `
      <div class="doctor-card glass-card">
        <img src="${d.img}" class="dr-img" alt="${d.name}">
        <div class="dr-spec">${d.specialty}</div>
        <div class="dr-name">${d.name}</div>
        <div class="dr-meta">
          <div class="dr-stat">⭐ ${d.rating}</div>
          <div class="dr-stat">📍 ${d.distance} km</div>
          <div class="dr-stat">🕒 ${d.wait}</div>
        </div>
        <div class="dr-footer">
          <div class="dr-fee">₹${d.fee}</div>
          <button class="btn-primary" style="padding: 8px 16px; font-size: 13px;">Book Now</button>
        </div>
      </div>
    `).join('');
  }
}

function resetFilters() {
  document.getElementById('searchInput').value = "";
  document.querySelector('input[name="spec"][value="all"]').checked = true;
  document.getElementById('feeRange').value = 1000;
  updateFeeDisplay(1000);
  document.querySelectorAll('.rating-btn')[0].click();
  document.getElementById('availToday').checked = false;
  filterDoctors();
}
