
import React, { useState, useEffect } from 'react';
import { User as UserIcon, Mail, Lock } from 'lucide-react';

interface RegisterFormProps {
  onRegister: (username: string, email: string) => void;
  onSwitchToLogin: () => void;
}

const RegisterForm: React.FC<RegisterFormProps> = ({ onRegister, onSwitchToLogin }) => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [sunY, setSunY] = useState(-50); // Initial position for sun animation

  useEffect(() => {
    // Simple sun descent animation
    const timer = setTimeout(() => setSunY(20), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username && email) {
      onRegister(username, email);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-purple-950">
      {/* Dynamic Purple Sunset Background */}
      <div 
        className="absolute inset-0 bg-gradient-to-b from-purple-600 via-fuchsia-800 to-indigo-950 transition-all duration-1000"
      />
      
      {/* Animated Sun */}
      <div 
        className="absolute left-1/2 -translate-x-1/2 w-48 h-48 bg-gradient-to-t from-orange-500 to-yellow-300 rounded-full blur-xl opacity-80 transition-all duration-[8000ms] ease-out"
        style={{ top: `${sunY}%` }}
      />

      {/* Silhouette Mountains */}
      <div className="absolute inset-0 pointer-events-none">
        <svg className="absolute bottom-0 w-full h-1/2" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path fill="#2e1065" d="M0,192L48,176C96,160,192,128,288,144C384,160,480,224,576,224C672,224,768,160,864,122.7C960,85,1056,75,1152,90.7C1248,107,1344,149,1392,170.7L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>

      {/* Registration Glass Card */}
      <div className="relative z-10 w-full max-w-md px-8 py-14 rounded-2xl backdrop-blur-2xl bg-white/10 border border-white/20 shadow-2xl mx-4">
        <h2 className="text-4xl font-bold text-white text-center mb-10 tracking-tight">Registration</h2>
        
        <form onSubmit={handleSubmit} className="space-y-10">
          <div className="relative">
            <UserIcon className="absolute right-0 top-1 text-white/70 w-5 h-5" />
            <input 
              type="text" 
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Name"
              className="w-full bg-transparent border-b border-white/30 pb-2 text-white placeholder:text-white/60 focus:outline-none focus:border-white transition-colors"
            />
          </div>

          <div className="relative">
            <Mail className="absolute right-0 top-1 text-white/70 w-5 h-5" />
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full bg-transparent border-b border-white/30 pb-2 text-white placeholder:text-white/60 focus:outline-none focus:border-white transition-colors"
            />
          </div>

          <div className="relative">
            <Lock className="absolute right-0 top-1 text-white/70 w-5 h-5" />
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full bg-transparent border-b border-white/30 pb-2 text-white placeholder:text-white/60 focus:outline-none focus:border-white transition-colors"
            />
          </div>

          <div className="flex items-center gap-3 text-sm text-white/80">
            <input type="checkbox" className="w-4 h-4 rounded border-white/30 bg-white/10" required />
            <span>I Agree to the Terms & Conditions</span>
          </div>

          <button 
            type="submit"
            className="w-full py-3.5 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-500 transform transition-all active:scale-[0.97] shadow-lg shadow-indigo-900/50"
          >
            Register
          </button>
        </form>

        <p className="mt-8 text-center text-white/70 text-sm">
          Already have an account? 
          <button onClick={onSwitchToLogin} className="ml-2 text-white font-semibold hover:underline">
            Login
          </button>
        </p>
      </div>
    </div>
  );
};

export default RegisterForm;
