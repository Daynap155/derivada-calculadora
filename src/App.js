import React, { useState } from 'react';
import { motion } from 'framer-motion';
import CalculatorComponent from './components/CalculatorComponent';
import StepsComponent from './components/StepsComponent';
import GraphComponent from './components/GraphComponent';
import useDarkMode from './hooks/useDarkMode';
import { FaSun, FaMoon } from 'react-icons/fa';

const App = () => {
  const [originalFunction, setOriginalFunction] = useState('');
  const [derivativeResult, setDerivativeResult] = useState('');
  const [theme, toggleTheme] = useDarkMode();

  const handleCalculation = (original, derived) => {
    setOriginalFunction(original);
    setDerivativeResult(derived);
  };

  return (
    <div className={`${theme} min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 text-gray-900 dark:text-gray-100 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-500`}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-end mb-8">
            <motion.button
              onClick={toggleTheme}
              className="p-3 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 shadow-lg hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {theme === 'light' ? <FaMoon className="w-6 h-6" /> : <FaSun className="w-6 h-6" />}
            </motion.button>
          </div>

          <h1 className="text-5xl font-extrabold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-700 dark:from-teal-400 dark:to-cyan-500">
            CALCULADORA DE DERIVADAS
          </h1>
          
          <CalculatorComponent onCalculate={handleCalculation} />
          
          <StepsComponent 
            originalFunction={originalFunction} 
            derivativeResult={derivativeResult} 
          />
          
          <GraphComponent 
            originalFunction={originalFunction} 
            derivativeResult={derivativeResult} 
          />
        </motion.div>
      </div>
    </div>
  );
};

export default App;