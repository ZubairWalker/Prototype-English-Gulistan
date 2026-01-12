
import React, { useState } from 'react';
import { Mail, ShieldCheck, Eye, EyeOff, User as UserIcon } from 'lucide-react';

interface LoginFormProps {
  onLogin: (email: string) => void;
  onSwitchToRegister: () => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onLogin, onSwitchToRegister }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) onLogin(email);
  };

  return (
    <div className="relative min-h-screen bg-black flex items-center justify-center overflow-hidden">
      {/* Background Image Layer */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-[10000ms] scale-110"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1548684224-118844876b50?auto=format&fit=crop&q=80&w=2000")',
          filter: 'brightness(0.7)'
        }}
      />
      
      {/* Mountains & Snow Overlay (Conceptual Visual Elements) */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/40 via-transparent to-transparent opacity-50" />

      {/* Login Glass Card */}
      <div className="relative z-10 w-full max-w-md px-6 py-12 rounded-3xl backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl mx-4">
        <h2 className="text-4xl font-bold text-white text-center mb-10 tracking-tight">Login</h2>
        
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="relative">
            <Mail className="absolute left-0 bottom-2 text-white/70 w-5 h-5" />
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              className="w-full bg-transparent border-b border-white/30 pb-2 pl-8 text-white placeholder:text-white/60 focus:outline-none focus:border-white transition-colors"
            />
          </div>

          <div className="relative">
            <ShieldCheck className="absolute left-0 bottom-2 text-white/70 w-5 h-5" />
            <input 
              type={showPassword ? "text" : "password"} 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password Confirmation"
              className="w-full bg-transparent border-b border-white/30 pb-2 pl-8 pr-10 text-white placeholder:text-white/60 focus:outline-none focus:border-white transition-colors"
            />
            <button 
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-0 bottom-2 text-white/70 hover:text-white"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <div className="flex items-center justify-between text-xs text-white/80 px-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="rounded border-white/30 bg-white/10" />
              <span>Remember me</span>
            </label>
            <a href="#" className="hover:underline">Forgot Password?</a>
          </div>

          <button 
            type="submit"
            className="w-full py-4 bg-white text-blue-950 font-bold rounded-xl hover:bg-opacity-90 transform transition-all active:scale-[0.98] shadow-lg"
          >
            Login
          </button>
        </form>

        <p className="mt-8 text-center text-white/70 text-sm">
          Don't have an account? 
          <button onClick={onSwitchToRegister} className="ml-2 text-white font-semibold hover:underline">
            Register
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginForm;
