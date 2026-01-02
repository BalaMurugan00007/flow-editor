import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Questions from './components/Questions';
import FlowEditor from './components/FlowEditor';
import Topbar from './components/Topbar';

export type View = 'dashboard' | 'questions' | 'flow-editor';

function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [selectedQuestion, setSelectedQuestion] = useState<string | null>(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  useEffect(() => {
    setIsSidebarCollapsed(currentView === 'flow-editor');
  }, [currentView]);

  const handleEditQuestion = (questionId: string) => {
    setSelectedQuestion(questionId);
    setCurrentView('flow-editor');
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'questions':
        return <Questions onEditQuestion={handleEditQuestion} />;
      case 'flow-editor':
        return <FlowEditor questionId={selectedQuestion} onBack={() => setCurrentView('questions')} />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col">
      {/* Topbar at the very top */}
      {currentView !== 'flow-editor' && <Topbar currentView={currentView} />}

      {/* Content area: sidebar + main view */}
      <div className="flex flex-1 h-full overflow-hidden">
        {/* Sidebar starts below Topbar */}
        <Sidebar 
          currentView={currentView} 
          onViewChange={setCurrentView}
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        />

        <main className={`flex-1 overflow-y-auto ${currentView !== 'flow-editor' ? 'p-6' : ''}`}>
          {renderCurrentView()}
        </main>
      </div>
    </div>
  );
}

export default App;
