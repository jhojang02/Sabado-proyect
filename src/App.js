import React, { useState } from 'react';
import { motion } from 'framer-motion';
import VacanteForm from './components/VacanteForm';
import SubmissionDisplay from './components/SubmissionDisplay';

const App = () => {
  const [submissions, setSubmissions] = useState([]);

  const handleNewSubmission = (newSubmission) => {
    setSubmissions(prevSubmissions => [newSubmission, ...prevSubmissions]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Imagen de fondo - Puedes cambiar la URL por la de tu logo o imagen */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-10" 
        style={{ backgroundImage: "url('https://via.placeholder.com/1920x1080/ADD8E6/ADD8E6?text=Logo+Empresa')" }}
      ></div>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-4xl z-10"
      >
        <VacanteForm onNewSubmission={handleNewSubmission} />
        <SubmissionDisplay submissions={submissions} />
      </motion.div>
    </div>
  );
};

export default App;
