import { useCallback, useState } from 'react';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { FeedbackTab } from './components/FeedbackTab';
import { LetsTalkModal } from './components/LetsTalkModal';
import { AboutPage } from './pages/AboutPage';
import { WorkPage } from './pages/WorkPage';
import { HomePage } from './pages/HomePage';
import type { PageRoute, ServiceId } from './types/witt';

export default function App() {
  const [preloaderVisible, setPreloaderVisible] = useState(true);
  const [currentPage, setCurrentPage] = useState<PageRoute>('about');
  const [talkOpen, setTalkOpen] = useState(false);
  const [talkService, setTalkService] = useState<ServiceId | undefined>(undefined);
  const [talkFounder, setTalkFounder] = useState<string | undefined>(undefined);

  const handleCompletePreloader = useCallback(() => {
    setPreloaderVisible(false);
  }, []);

  const handleOpenTalk = useCallback(
    (options?: { service?: ServiceId; founder?: string }) => {
      setTalkService(options?.service);
      setTalkFounder(options?.founder);
      setTalkOpen(true);
    },
    []
  );

  const handleCloseTalk = useCallback(() => {
    setTalkOpen(false);
  }, []);

  return (
    <div className="min-h-screen bg-[#F6F4EE] text-[#141413] relative overflow-x-clip">
      <Preloader visible={preloaderVisible} onComplete={handleCompletePreloader} />

      <Navbar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        onOpenTalk={() => handleOpenTalk()}
      />

      <FeedbackTab />

      {currentPage === 'about' && (
        <AboutPage onNavigate={setCurrentPage} onOpenTalk={handleOpenTalk} />
      )}
      {currentPage === 'work' && (
        <WorkPage onNavigate={setCurrentPage} onOpenTalk={handleOpenTalk} />
      )}
      {currentPage === 'home' && (
        <HomePage onNavigate={setCurrentPage} onOpenTalk={handleOpenTalk} />
      )}

      <LetsTalkModal
        open={talkOpen}
        initialService={talkService}
        initialFounder={talkFounder}
        onClose={handleCloseTalk}
      />
    </div>
  );
}
