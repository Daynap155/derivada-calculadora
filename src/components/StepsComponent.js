import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBookOpen } from 'react-icons/fa';
import { parse, derivative } from 'mathjs';

const StepsComponent = ({ originalFunction, derivativeResult, variable = 'x' }) => {
  const getDetailedSteps = (func, deriv, varName) => {
    if (!func || !deriv) {
      return [];
    }

    const steps = [];
    steps.push(`Función original: f(${varName}) = ${func}`);
    steps.push(`Objetivo: Calcular la derivada de f(${varName}) con respecto a ${varName}, es decir, f'(${varName}) = d/d${varName}(${func})`);
    steps.push(`---`);

    try {
      const node = parse(func);

      // Función auxiliar para obtener pasos de derivación de nodos
      const getDerivativeSteps = (currentNode) => {
        const currentSteps = [];
        if (currentNode.isConstantNode) {
          currentSteps.push(`La derivada de una constante (${currentNode.toString()}) es 0.`);
          return currentSteps;
        }
        if (currentNode.isSymbolNode && currentNode.name === varName) {
          currentSteps.push(`La derivada de ${varName} con respecto a ${varName} es 1.`);
          return currentSteps;
        }
        if (currentNode.isOperatorNode) {
          const op = currentNode.op;
          const args = currentNode.args;

          if (op === '+') {
            currentSteps.push(`Aplicando la Regla de la Suma: d/d${varName}(A + B) = d/d${varName}(A) + d/d${varName}(B)`);
            args.forEach(arg => {
              currentSteps.push(`Derivando el término: ${arg.toString()}`);
              currentSteps.push(...getDerivativeSteps(arg));
            });
          } else if (op === '-') {
            currentSteps.push(`Aplicando la Regla de la Resta: d/d${varName}(A - B) = d/d${varName}(A) - d/d${varName}(B)`);
            args.forEach(arg => {
              currentSteps.push(`Derivando el término: ${arg.toString()}`);
              currentSteps.push(...getDerivativeSteps(arg));
            });
          } else if (op === '*') {
            if (args[0].isConstantNode && args[1].isSymbolNode && args[1].name === varName) {
                currentSteps.push(`Aplicando la Regla de la Constante por una Función: d/d${varName}(c * ${varName}) = c * d/d${varName}(${varName}) = c * 1 = c`);
                currentSteps.push(`Derivando ${currentNode.toString()}: ${args[0].toString()}`);
            } else if (args[0].isConstantNode) {
                currentSteps.push(`Aplicando la Regla de la Constante por una Función: d/d${varName}(c * f(${varName})) = c * d/d${varName}(f(${varName}))`);
                currentSteps.push(`Derivando el factor variable: ${args[1].toString()}`);
                currentSteps.push(...getDerivativeSteps(args[1]));
            } else if (args[1].isConstantNode) {
                currentSteps.push(`Aplicando la Regla de la Constante por una Función: d/d${varName}(f(${varName}) * c) = c * d/d${varName}(f(${varName}))`);
                currentSteps.push(`Derivando el factor variable: ${args[0].toString()}`);
                currentSteps.push(...getDerivativeSteps(args[0]));
            } else {
                currentSteps.push(`Aplicando la Regla del Producto: d/d${varName}(u * v) = u'v + uv'`);
                currentSteps.push(`Identificando u = ${args[0].toString()} y v = ${args[1].toString()}`);
                currentSteps.push(`Calculando u' = d/d${varName}(${args[0].toString()}):`);
                currentSteps.push(...getDerivativeSteps(args[0]));
                currentSteps.push(`Calculando v' = d/d${varName}(${args[1].toString()}):`);
                currentSteps.push(...getDerivativeSteps(args[1]));
            }
          } else if (op === '^') {
            if (args[1].isConstantNode) { // Power Rule: x^n
              currentSteps.push(`Aplicando la Regla de la Potencia: d/d${varName}(${varName}^n) = n * ${varName}^(n-1)`);
              currentSteps.push(`Derivando ${currentNode.toString()}: ${args[1].toString()} * ${args[0].toString()}^(${args[1].toString()}-1)`);
            } else { // General Power Rule or Chain Rule
              currentSteps.push(`Aplicando la Regla de la Cadena o Regla General de la Potencia: d/d${varName}(f(g(${varName}))^n) o d/d${varName}(u^v)`);
              currentSteps.push(`Esto es más complejo y requiere pasos intermedios.`);
            }
          }
        } else if (currentNode.isFunctionNode) {
          const funcName = currentNode.fn.name;
          const arg = currentNode.args[0];
          currentSteps.push(`Derivando la función ${funcName}(${arg.toString()}):`);
          if (funcName === 'sin') {
            currentSteps.push(`Aplicando la Regla de la Cadena para sin(u): d/d${varName}(sin(u)) = cos(u) * d/d${varName}(u)`);
            currentSteps.push(`Derivando el argumento u = ${arg.toString()}:`);
            currentSteps.push(...getDerivativeSteps(arg));
          } else if (funcName === 'cos') {
            currentSteps.push(`Aplicando la Regla de la Cadena para cos(u): d/d${varName}(cos(u)) = -sin(u) * d/d${varName}(u)`);
            currentSteps.push(`Derivando el argumento u = ${arg.toString()}:`);
            currentSteps.push(...getDerivativeSteps(arg));
          } else if (funcName === 'tan') {
            currentSteps.push(`Aplicando la Regla de la Cadena para tan(u): d/d${varName}(tan(u)) = sec^2(u) * d/d${varName}(u)`);
            currentSteps.push(`Derivando el argumento u = ${arg.toString()}:`);
            currentSteps.push(...getDerivativeSteps(arg));
          } else if (funcName === 'log' || funcName === 'ln') {
            currentSteps.push(`Aplicando la Regla de la Cadena para ln(u): d/d${varName}(ln(u)) = (1/u) * d/d${varName}(u)`);
            currentSteps.push(`Derivando el argumento u = ${arg.toString()}:`);
            currentSteps.push(...getDerivativeSteps(arg));
          } else if (funcName === 'sqrt') {
            currentSteps.push(`Aplicando la Regla de la Cadena para sqrt(u): d/d${varName}(sqrt(u)) = (1 / (2 * sqrt(u))) * d/d${varName}(u)`);
            currentSteps.push(`Derivando el argumento u = ${arg.toString()}:`);
            currentSteps.push(...getDerivativeSteps(arg));
          } else if (funcName === 'e') { // Assuming e^u
            currentSteps.push(`Aplicando la Regla de la Cadena para e^u: d/d${varName}(e^u) = e^u * d/d${varName}(u)`);
            currentSteps.push(`Derivando el argumento u = ${arg.toString()}:`);
            currentSteps.push(...getDerivativeSteps(arg));
          }
        }
        return currentSteps;
      };

      steps.push(...getDerivativeSteps(node));
      steps.push(`---`);
      steps.push(`Resultado final: f'(${varName}) = ${deriv}`);

    } catch (e) {
      console.error("Error al generar pasos detallados:", e);
      steps.push(`No se pudieron generar pasos detallados para esta función. Intenta con una más simple.`);
      steps.push(`Resultado final: f'(${varName}) = ${deriv}`);
    }

    return steps;
  };

  const steps = getDetailedSteps(originalFunction, derivativeResult, variable);

  return (
    <motion.div
      className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-8 shadow-xl mb-8 dark:bg-gray-800/90 dark:border-gray-700"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-3">
        <FaBookOpen className="text-emerald-500 dark:text-emerald-400" />
        Procedimiento de cada paso 
      </h2>
      <AnimatePresence mode="wait">
        {steps.length > 0 && originalFunction && derivativeResult ? (
          <motion.div
            key="steps-content"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
          >
            {steps.map((step, index) => (
              <motion.p
                key={index}
                className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-gray-800 font-mono text-lg dark:bg-gray-700/50 dark:border-gray-600 dark:text-gray-200"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                {step}
              </motion.p>
            ))}
          </motion.div>
        ) : (
          <motion.p
            key="no-steps"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="text-gray-500 dark:text-gray-400 text-lg"
          >
            ¡Deriva una función primero para ver la magia del paso a paso!
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default StepsComponent;