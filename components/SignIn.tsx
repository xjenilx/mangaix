
import React, { useState } from 'react';
import { User } from '../types';

interface SignInProps {
  onSignIn: (user: User) => void;
}

const SignIn: React.FC<SignInProps> = ({ onSignIn }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleMockSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      onSignIn({
        id: 'user-123',
        name: 'Guest Architect',
        email: email || 'guest@mangaix.ai',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix'
      });
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[500] bg-black flex items-center justify-center p-6">
      {/* Background Hero */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/manga-bg/1920/1080" 
          className="w-full h-full object-cover opacity-40 blur-sm"
          alt="background"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/80" />
      </div>

      <div className="relative z-10 w-full max-w-[450px] bg-black/75 backdrop-blur-md border border-white/10 p-16 rounded-lg shadow-2xl">
        <h1 className="text-3xl font-bold mb-8">Sign In</h1>
        
        <form onSubmit={handleMockSignIn} className="space-y-4">
          <input 
            type="email"
            placeholder="Email or phone number"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-[#333] border-none rounded p-4 text-white focus:bg-[#454545] outline-none transition-colors"
          />
          <input 
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-[#333] border-none rounded p-4 text-white focus:bg-[#454545] outline-none transition-colors"
          />
          <button 
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#e50914] text-white font-bold py-4 rounded transition-all hover:bg-red-700 active:scale-95 disabled:opacity-50"
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-8 space-y-4">
          <div className="flex items-center gap-4 text-gray-400 text-sm">
            <div className="h-px flex-1 bg-white/10" />
            <span>OR</span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <button 
            onClick={handleMockSignIn}
            className="w-full bg-white text-black font-bold py-4 rounded flex items-center justify-center gap-3 hover:bg-white/90 transition-all active:scale-95"
          >
            <img src="https://www.google.com/favicon.ico" className="w-5 h-5" alt="Google" />
            Sign in with Google
          </button>
        </div>

        <div className="mt-12 text-gray-500 text-sm">
          <p>New to MANGAix? <button className="text-white hover:underline">Sign up now.</button></p>
          <p className="mt-4 text-[12px] leading-relaxed">
            This page is protected by Google reCAPTCHA to ensure you're not a bot. <button className="text-blue-500 hover:underline">Learn more.</button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
