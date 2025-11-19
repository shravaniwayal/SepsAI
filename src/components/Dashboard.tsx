import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Home, Activity, History, LogOut, Menu, X } from 'lucide-react';
import PredictionForm from './PredictionForm';
import PredictionHistory from './PredictionHistory';

type View = 'home' | 'predict' | 'history';

export default function Dashboard({ onLogout }: { onLogout: () => void }) {
  const { profile, signOut } = useAuth();
  const [currentView, setCurrentView] = useState<View>('home');
  const [sidebarOpen, setSidebarOpen] = useState(false);

 const handleSignOut = async () => {
  try {
    await signOut();
    onLogout(); // 👈 This sends the user to the Landing page
  } catch (error) {
    console.error('Error signing out:', error);
  }
};


  const NavItem = ({ view, icon: Icon, label }: { view: View; icon: any; label: string }) => (
    <button
      onClick={() => {
        setCurrentView(view);
        setSidebarOpen(false);
      }}
      className={`flex items-center space-x-3 w-full px-4 py-3 rounded-lg transition ${
        currentView === view
          ? 'bg-blue-600 text-white'
          : 'text-gray-700 hover:bg-gray-100'
      }`}
    >
      <Icon className="w-5 h-5" />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden transition-opacity ${
          sidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setSidebarOpen(false)}
      />

<aside
  className={`fixed lg:static inset-y-0 left-0 z-30 w-64 bg-white shadow-lg transform transition-transform lg:transform-none ${
    sidebarOpen ? 'translate-x-0' : '-translate-x-full'
  }`}
>
  <div className="relative flex flex-col h-full">
    <div className="p-6 pb-24"> {/* 👈 added pb-24 to avoid overlap */}
      <div className="flex items-center space-x-3 mb-8">
        <div className="bg-blue-600 p-2 rounded-lg">
          <Activity className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-xl font-bold text-gray-800">Sepsis Detect</h1>
      </div>

      <nav className="space-y-2">
        <NavItem view="home" icon={Home} label="Home" />
        <NavItem view="predict" icon={Activity} label="Predict" />
        <NavItem view="history" icon={History} label="History" />
      </nav>
    </div>

    <div className="absolute bottom-0 left-0 right-0 p-6 border-t bg-white">
      <button
        onClick={handleSignOut}
        className="flex items-center justify-center space-x-2 w-full py-3 text-red-600 font-medium hover:bg-red-50 rounded-lg transition"
      >
        <LogOut className="w-5 h-5" />
        <span>Logout</span>
      </button>
    </div>
  </div>
</aside>


      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow-sm">
          <div className="px-4 py-4 sm:px-6 lg:px-8 flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              <Menu className="w-6 h-6" />
            </button>

            <div className="flex-1 lg:ml-0 ml-4">
              <h2 className="text-2xl font-bold text-gray-800">
                Welcome, {profile?.full_name}
              </h2>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {currentView === 'home' && (
            <div className="max-w-4xl">
              <div className="bg-white rounded-xl shadow-md p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  Patient Dashboard
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Welcome to the Sepsis Detection System. This platform uses advanced algorithms
                  to assess sepsis risk based on vital signs and clinical parameters.
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-blue-50 rounded-lg p-6 border border-blue-100">
                    <Activity className="w-8 h-8 text-blue-600 mb-3" />
                    <h4 className="font-semibold text-gray-800 mb-2">Risk Assessment</h4>
                    <p className="text-sm text-gray-600">
                      Enter vital signs to receive an immediate sepsis risk prediction
                    </p>
                    <button
                      onClick={() => setCurrentView('predict')}
                      className="mt-4 text-blue-600 font-medium hover:text-blue-700 transition"
                    >
                      Start Prediction →
                    </button>
                  </div>

                  <div className="bg-green-50 rounded-lg p-6 border border-green-100">
                    <History className="w-8 h-8 text-green-600 mb-3" />
                    <h4 className="font-semibold text-gray-800 mb-2">Prediction History</h4>
                    <p className="text-sm text-gray-600">
                      Review your previous assessments and track trends over time
                    </p>
                    <button
                      onClick={() => setCurrentView('history')}
                      className="mt-4 text-green-600 font-medium hover:text-green-700 transition"
                    >
                      View History →
                    </button>
                  </div>
                </div>

                <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-sm text-yellow-800">
                    <strong>Note:</strong> This system is designed to assist healthcare
                    professionals and should not replace clinical judgment. Always consult
                    with a medical professional for accurate diagnosis and treatment.
                  </p>
                </div>
              </div>
            </div>
          )}

          {currentView === 'predict' && <PredictionForm />}
          {currentView === 'history' && <PredictionHistory />}
        </main>
      </div>
    </div>
  );
}
