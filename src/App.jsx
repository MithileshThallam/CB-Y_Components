import { motion, AnimatePresence } from 'framer-motion';
import RequirementsList from './components/RequirementsList';

function App() {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="requirements-list"
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -100 }}
        transition={{ duration: 0.5 }}
      >
        <RequirementsList />
      </motion.div>
    </AnimatePresence>
  );
}

export default App;