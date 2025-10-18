import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'signup'

  // Check for existing authentication on app load
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        setUser(userData);
        setIsAuthenticated(true);
      } catch (error) {
        console.error('Error parsing saved user data:', error);
        localStorage.removeItem('user');
      }
    }
  }, []);

  // Simulate OTP generation and verification
  const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
  };

  const sendOTP = async (phoneNumber) => {
    setIsLoading(true);
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const otp = generateOTP();
      
      // In a real app, you would send this OTP via WhatsApp API
      console.log(`OTP for ${phoneNumber}: ${otp}`);
      
      // Store OTP temporarily (in real app, this would be handled by backend)
      sessionStorage.setItem('pendingOTP', otp);
      sessionStorage.setItem('pendingPhone', phoneNumber);
      
      return { success: true, message: 'OTP sent successfully' };
    } catch (error) {
      return { success: false, message: 'Failed to send OTP' };
    } finally {
      setIsLoading(false);
    }
  };

  const verifyOTP = async (enteredOTP) => {
    setIsLoading(true);
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const storedOTP = sessionStorage.getItem('pendingOTP');
      const phoneNumber = sessionStorage.getItem('pendingPhone');
      
      if (enteredOTP === storedOTP) {
        // Create user object
        const userData = {
          id: Date.now().toString(),
          phoneNumber,
          name: `User ${phoneNumber.slice(-4)}`,
          joinedAt: new Date().toISOString(),
        };
        
        setUser(userData);
        setIsAuthenticated(true);
        localStorage.setItem('user', JSON.stringify(userData));
        
        // Clear temporary data
        sessionStorage.removeItem('pendingOTP');
        sessionStorage.removeItem('pendingPhone');
        
        return { success: true, message: 'Login successful' };
      } else {
        return { success: false, message: 'Invalid OTP' };
      }
    } catch (error) {
      return { success: false, message: 'Verification failed' };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('user');
  };

  const openAuthModal = (mode = 'login') => {
    setAuthMode(mode);
    setShowAuthModal(true);
  };

  const closeAuthModal = () => {
    setShowAuthModal(false);
    setAuthMode('login'); // Reset to login mode
  };

  const switchAuthMode = () => {
    setAuthMode(authMode === 'login' ? 'signup' : 'login');
  };

  const value = {
    user,
    isAuthenticated,
    isLoading,
    showAuthModal,
    authMode,
    sendOTP,
    verifyOTP,
    logout,
    openAuthModal,
    closeAuthModal,
    switchAuthMode,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
