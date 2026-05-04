# 🏥 CureAI - Your Intelligent Healthcare Assistant

CureAI is a premium, high-fidelity healthcare platform designed to provide seamless medical assistance. It combines advanced AI symptom analysis with a robust doctor-matching and appointment-booking system, all wrapped in a modern, dark-themed UI with glassmorphism aesthetics.

## ✨ Features

- **🤖 AI Health Assistant**: Powered by Claude (Anthropic), offering intelligent symptom analysis and health guidance.
- **👨‍⚕️ Doctor Directory**: A comprehensive list of specialists with dynamic filtering and sorting.
- **📅 Appointment Booking**: A streamlined, modal-based booking flow including patient details and payment simulation.
- **👤 User Dashboard**: Personalized profiles for managing appointments and health records.
- **💎 Premium UI**: A sleek, dark-themed interface with glassmorphism, responsive across all devices.

## 🛠️ Tech Stack

### Frontend
- **React 19**
- **Vite**
- **React Router Dom** (Navigation)
- **Lucide React** (Icons)
- **Vanilla CSS** (Custom Design System)

### Backend
- **Node.js & Express**
- **Anthropic SDK** (AI Chat)
- **Supabase** (Database & Persistence)
- **CORS & Dotenv**

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd medical-assistant
   ```

2. **Setup Frontend**
   ```bash
   npm install
   npm run dev
   ```

3. **Setup Backend**
   ```bash
   cd src/backend
   npm install
   ```
   Create a `.env` file in `src/backend` and add your credentials:
   ```env
   ANTHROPIC_API_KEY=your_anthropic_api_key
   SUPABASE_URL=your_supabase_url
   SUPABASE_KEY=your_supabase_key
   ```
   Run the server:
   ```bash
   node server.js
   ```

## 🌐 Deployment

The project is configured for deployment on platforms like Vercel or Netlify.

> [!TIP]
> When deploying the frontend as a Single Page Application (SPA), ensure your hosting provider is configured to redirect all requests to `index.html`. For Vercel, use a `vercel.json` file.

## 📄 License

This project is licensed under the MIT License.
