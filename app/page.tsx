"use client"
import { useState } from "react";
import LandingPage from "@/components/LandingPage";
import UserTypeSelection from "@/components/UserTypeSelection";
import WalletConnection from "@/components/WalletConnection";
import ArtistDashboard from "@/components/ArtistDashboard";
import FanDashboard from "@/components/FanDashboard";

type AppState = 'landing' | 'userTypeSelection' | 'walletConnection' | 'dashboard';
type UserType = 'artist' | 'fan' | null;

const Index = () => {
  const [currentState, setCurrentState] = useState<AppState>('landing');
  const [userType, setUserType] = useState<UserType>(null);

  const handleGetStarted = () => {
    setCurrentState('userTypeSelection');
  };

  const handleSelectUserType = (type: 'artist' | 'fan') => {
    setUserType(type);
    setCurrentState('walletConnection');
  };

  const handleWalletConnect = () => {
    setCurrentState('dashboard');
  };

  if (currentState === 'landing') {
    return <LandingPage onGetStarted={handleGetStarted} />;
  }

  if (currentState === 'userTypeSelection') {
    return <UserTypeSelection onSelectUserType={handleSelectUserType} />;
  }

  if (currentState === 'walletConnection' && userType) {
    return <WalletConnection userType={userType} onConnect={handleWalletConnect} />;
  }

  if (currentState === 'dashboard' && userType === 'artist') {
    return <ArtistDashboard />;
  }

  if (currentState === 'dashboard' && userType === 'fan') {
    return <FanDashboard />;
  }

  return <ArtistDashboard />;
};

export default Index;
