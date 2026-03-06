
import React, { useState } from 'react';
import { SubmissionStatus } from './types';
import type { ProblemData, AISolution, SubmissionLog, View } from './types';
import { analyzeProblem } from './services/geminiService';
import Header from './components/Header';
import ProblemForm from './components/ProblemForm';
import SolutionDisplay from './components/SolutionDisplay';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import BottomNav from './components/layout/BottomNav';


function App() {
  const [view, setView] = useState<View>('dashboard');
  const [solution, setSolution] = useState<AISolution | null>(null);
  const [currentStatus, setCurrentStatus] = useState<SubmissionStatus | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  const handleFormSubmit = async (data: ProblemData) => {
    setIsLoading(true);
    setError(null);
    setSolution(null);
    setCurrentStatus(SubmissionStatus.Pending);
    try {
      const result = await analyzeProblem(data);
      setSolution(result);

      const logs: SubmissionLog[] = JSON.parse(localStorage.getItem('submissionLogs') || '[]');
      const newLog: SubmissionLog = { 
          ...data,
          id: `sub_${Date.now()}`,
          timestamp: Date.now(),
          solution: result, // Store the full AI solution
          status: SubmissionStatus.Pending
      };
      logs.push(newLog);
      localStorage.setItem('submissionLogs', JSON.stringify(logs));

    } catch (err) {
      setError('حدث خطأ أثناء تحليل المشكلة. الرجاء المحاولة مرة أخرى لاحقًا.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const resetToDashboard = () => {
    setSolution(null);
    setError(null);
    setView('dashboard');
  };
  
  const handleLoginSuccess = () => {
    setIsAdminLoggedIn(true);
    setView('adminDashboard');
  };
  
  const handleLogout = () => {
    setIsAdminLoggedIn(false);
    setView('dashboard');
  }

  // Admin views are rendered separately, without the public layout/nav
  if (view === 'adminLogin') {
      return <AdminLogin onLoginSuccess={handleLoginSuccess} onBackToHome={() => setView('dashboard')} />;
  }
  if (view === 'adminDashboard') {
      if (isAdminLoggedIn) {
          return <AdminDashboard onLogout={handleLogout} />;
      }
      // If not logged in, redirect to login
      setView('adminLogin');
      return <AdminLogin onLoginSuccess={handleLoginSuccess} onBackToHome={() => setView('dashboard')} />;
  }
      
  // Public views are rendered inside the main layout with the bottom navigation
  return (
    <div className="min-h-screen bg-moe-bg text-moe-dark font-sans selection:bg-moe-blue/10 selection:text-moe-blue">
      {/* Decorative Background Blobs */}
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-moe-blue/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-moe-accent/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 py-12 max-w-5xl pb-32 relative z-10">
        <Header />
        <main className="mt-12">
          <div className="bg-white/40 backdrop-blur-xl p-8 sm:p-12 rounded-[4rem] border border-white shadow-2xl shadow-moe-blue/5 min-h-[60vh] transition-all duration-500">
            {view === 'dashboard' ? (
              <Dashboard onStartForm={() => setView('form')} />
            ) : ( // This handles the 'form' view
              <div className="animate-fade-in">
                { !solution && !isLoading && !error ? (
                  <ProblemForm onSubmit={handleFormSubmit} isLoading={isLoading} />
                ) : (
                  <SolutionDisplay 
                    solution={solution} 
                    isLoading={isLoading} 
                    error={error}
                    status={currentStatus}
                    onReset={resetToDashboard} 
                  />
                )}
              </div>
            )}
          </div>
        </main>
        <Footer />
      </div>
      <BottomNav activeView={view} setView={setView} />
    </div>
  );
}

export default App;