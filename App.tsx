
import React, { useState } from 'react';
import { AppView, User } from './types';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import HomePage from './components/HomePage';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>('login');
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (email: string) => {
    // Mock login logic
    setUser({ username: 'Guest User', email });
    setCurrentView('home');
  };

  const handleRegister = (username: string, email: string) => {
    // Registration logic
    setUser({ username, email });
    setCurrentView('home');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('login');
  };

  const navigateTo = (view: AppView) => {
    setCurrentView(view);
  };

  return (
    <div className="min-h-screen w-full font-sans transition-all duration-700">
      {currentView === 'login' && (
        <LoginForm 
          onLogin={handleLogin} 
          onSwitchToRegister={() => navigateTo('register')} 
        />
      )}
      
      {currentView === 'register' && (
        <RegisterForm 
          onRegister={handleRegister} 
          onSwitchToLogin={() => navigateTo('login')} 
        />
      )}

      {currentView === 'home' && user && (
        <HomePage 
          user={user} 
          onLogout={handleLogout} 
        />
      )}
    </div>
  );
};

export default App;
