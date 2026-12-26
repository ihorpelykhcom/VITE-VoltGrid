import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { motion, MotionConfig } from 'motion/react';
import { MotionPressFeedback } from './components/MotionPressFeedback';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';

export function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <MotionPressFeedback />
        <AnimatedRoutes />
      </MotionConfig>
    </BrowserRouter>
  );
}

function AnimatedRoutes() {
  const { pathname } = useLocation();

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </motion.div>
  );
}

export default App;
