import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { evaluate, derivative } from 'mathjs';
import { FaCalculator, FaExclamationTriangle, FaCheckCircle, FaLightbulb } from 'react-icons/fa';

const CalculatorComponent = ({ onCalculate }) => {
  const [expression, setExpression] = useState('');
  const [variable, setVariable] = useState('x'); // Nueva variable de estado para la variable de derivación
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const exampleFunctions = [
    { func: 'x^2 + 3*x - 5', var: 'x' },
    { func: 'sin(x)', var: 'x' },
    { func: 'ln(x^2 + 1)', var: 'x' },
    { func: 'e^(2*x)', var: 'x' },
    { func: 'y^3 + 2*y', var: 'y' },
    { func: 't*sin(t)', var: 't' },
    { func: 'sqrt(x)', var: 'x' },
    { func: 'tan(x)', var: 'x' },
  ];

  const handleCalculate = () => {
    setError('');
    setResult('');
    if (!expression.trim()) {
      setError('¡No seas tímido! Escribe una función para derivar.');
      return;
    }

    try {
      // Intenta parsear la expresión para una validación sintáctica básica
      // Reemplazar la variable de derivación con un número para una evaluación básica
      const tempExpression = expression.replace(new RegExp(variable, 'g'), '1');
      evaluate(tempExpression); 

      // Intenta derivar la expresión respecto a la variable seleccionada
      const derived = derivative(expression, variable).toString();
      setResult(derived);
      onCalculate(expression, derived, variable); // Pasa la variable a onCalculate
    } catch (e) {
      let errorMessage = '¡Ups! Esa función parece estar en otro idioma. Revisa la sintaxis.';
      if (e.message.includes('Undefined symbol')) {
        errorMessage = `¡Símbolo no reconocido! Asegúrate de usar solo "${variable}" como variable de derivación y funciones matemáticas válidas (sin, cos, tan, log, ln, sqrt, etc.).`;
      } else if (e.message.includes('Unexpected type of argument')) {
        errorMessage = '¡Argumento inválido! Revisa que los argumentos de tus funciones sean correctos (ej: sin(x), no sinx).';
      } else if (e.message.includes('Unexpected end of expression')) {
        errorMessage = '¡Expresión incompleta! Parece que te falta algo al final.';
      } else if (e.message.includes('Unexpected operator')) {
        errorMessage = '¡Operador inesperado! Revisa que los operadores estén bien colocados.';
      }
      setError(errorMessage);
      console.error("Error de validación:", e);
    }
  };

  const handleExampleClick = (func, varName) => {
    setExpression(func);
    setVariable(varName);
    setError('');
    setResult('');
  };

  return (
    <motion.div
      className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-8 shadow-xl mb-8 dark:bg-gray-800/90 dark:border-gray-700"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-3">
        <FaCalculator className="text-teal-500 dark:text-teal-400" />
        Calcule cualquier funciones
      </h2>
      <div className="mb-4">
        <label htmlFor="functionInput" className="block text-gray-700 dark:text-gray-300 text-lg font-medium mb-2">
          Tu función (ej: x^2 + 3*x, sin(y), ln(z^2)):
        </label>
        <input
          id="functionInput"
          type="text"
          value={expression}
          onChange={(e) => setExpression(e.target.value)}
          placeholder="Escribe tu función aquí..."
          className="w-full px-5 py-3 bg-gray-50/80 border border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 transition-all duration-300 text-gray-900 placeholder-gray-500 font-medium text-lg dark:bg-gray-700/80 dark:border-gray-600 dark:text-gray-100 dark:placeholder-gray-400"
        />
      </div>
      <div className="mb-6">
        <label htmlFor="variableSelect" className="block text-gray-700 dark:text-gray-300 text-lg font-medium mb-2">
          Derivar respecto a:
        </label>
        <select
          id="variableSelect"
          value={variable}
          onChange={(e) => setVariable(e.target.value)}
          className="w-full px-5 py-3 bg-gray-50/80 border border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 transition-all duration-300 text-gray-900 font-medium text-lg dark:bg-gray-700/80 dark:border-gray-600 dark:text-gray-100"
        >
          <option value="x">x</option>
          <option value="y">y</option>
          <option value="z">z</option>
          <option value="t">t</option>
          {/* Puedes añadir más variables si lo deseas */}
        </select>
      </div>

      <div className="mb-6">
        <h3 className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
          <FaLightbulb className="text-yellow-500" />
          Funciones de Ejemplo:
        </h3>
        <div className="flex flex-wrap gap-2">
          {exampleFunctions.map((ex, index) => (
            <motion.button
              key={index}
              onClick={() => handleExampleClick(ex.func, ex.var)}
              className="px-4 py-2 bg-gray-100 border border-gray-200 rounded-full text-sm font-medium text-gray-700 hover:bg-gray-200 transition-colors duration-200 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-600"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {ex.func} (var: {ex.var})
            </motion.button>
          ))}
        </div>
      </div>

      <motion.button
        onClick={handleCalculate}
        className="w-full bg-gradient-to-r from-teal-500 to-cyan-600 text-white font-bold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 text-lg"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <FaCalculator />
        Calcular Derivada
      </motion.button>

      <AnimatePresence>
        {error && (
          <motion.div
            className="mt-6 bg-red-50 border border-red-200 text-red-700 px-5 py-3 rounded-xl flex items-center gap-3 dark:bg-red-900/30 dark:border-red-700 dark:text-red-300"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <FaExclamationTriangle className="text-red-500 dark:text-red-400" />
            <p className="font-medium">{error}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {result && (
          <motion.div
            className="mt-6 bg-green-50 border border-green-200 text-green-700 px-5 py-3 rounded-xl dark:bg-green-900/30 dark:border-green-700 dark:text-green-300"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
              <FaCheckCircle className="text-green-500 dark:text-green-400" />
              Resultado:
            </h3>
            <motion.p 
              className="text-2xl font-semibold text-gray-900 dark:text-gray-100"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 }}
            >
              d/d{variable}({expression}) = {result}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default CalculatorComponent;