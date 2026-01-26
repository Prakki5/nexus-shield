
import React, { useState } from 'react';
import { View } from './types';
import Layout from './components/layout';
import Dashboard from './components/dashboard';
import UrlScanner from './components/urlscanner';
import FileScanner from './components/filescanner';
import PasswordChecker from './components/passwordchecker';
import AiAssistant from './components/aiassistant';
import Quiz from './components/quiz';
import Faqs from './components/faqs';
import Login from './components/login';
import Feedback from './components/feedback';
import Profile from './components/profile';
import QrCodeScanner from './components/Qrcodescanner';

const App = () => {
  const [view, setView] = useState(View.DASHBOARD);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [userProvider, setUserProvider] = useState('nexus');

  const handleLogin = (email, provider) => {
    setUserEmail(email);
    setUserProvider(provider);
    setIsLoggedIn(true);
    setView(View.DASHBOARD);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserEmail('');
    setUserProvider('nexus');
  };

  if (!isLoggedIn) {
    return React.createElement(Login, { onLogin: handleLogin });
  }

  const renderContent = () => {
    switch (view) {
      case View.DASHBOARD: return React.createElement(Dashboard);
      case View.URL_SCANNER: return React.createElement(UrlScanner);
      case View.FILE_SCANNER: return React.createElement(FileScanner);
      case View.PASSWORD_CHECKER: return React.createElement(PasswordChecker);
      case View.AI_ASSISTANT: return React.createElement(AiAssistant);
      case View.QUIZ: return React.createElement(Quiz);
      case View.FAQS: return React.createElement(Faqs);
      case View.FEEDBACK: return React.createElement(Feedback);
      case View.PROFILE: return React.createElement(Profile, { email: userEmail, provider: userProvider });
      case View.QR_CODE: return React.createElement(QrCodeScanner);
      default: return React.createElement(Dashboard);
    }
  };

  return React.createElement(Layout,
    {
      currentView: view,
      onViewChange: setView,
      isLoggedIn: isLoggedIn,
      onLogout: handleLogout,
      userEmail: userEmail,
      userProvider: userProvider
    },
    renderContent()
  );
};

export default App;
