import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { evaluate } from 'mathjs';
import { FaChartLine, FaPalette } from 'react-icons/fa';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const GraphComponent = ({ originalFunction, derivativeResult, variable = 'x' }) => {
  const chartRef = useRef(null);
  const [chartData, setChartData] = useState({
    labels: [],
    datasets: [],
  });
  const [originalColor, setOriginalColor] = useState('#06B6D4'); // Default Teal-500
  const [derivativeColor, setDerivativeColor] = useState('#10B981'); // Default Emerald-500

  useEffect(() => {
    if (originalFunction && derivativeResult) {
      const labels = [];
      const originalData = [];
      const derivativeData = [];

      // Generar puntos para el gráfico
      for (let i = -10; i <= 10; i += 0.5) {
        const x = i;
        labels.push(x.toFixed(1));
        try {
          // Reemplazar la variable dinámica en la expresión
          originalData.push(evaluate(originalFunction.replace(new RegExp(variable, 'g'), `(${x})`)));
          derivativeData.push(evaluate(derivativeResult.replace(new RegExp(variable, 'g'), `(${x})`)));
        } catch (e) {
          // Manejar errores de evaluación si la función no es válida para ciertos puntos
          originalData.push(NaN);
          derivativeData.push(NaN);
        }
      }

      setChartData({
        labels: labels,
        datasets: [
          {
            label: `Función Original f(${variable})`,
            data: originalData,
            borderColor: originalColor,
            backgroundColor: `${originalColor}33`, // 20% opacity
            tension: 0.1,
            pointRadius: 0,
          },
          {
            label: `Función Derivada f'(${variable})`,
            data: derivativeData,
            borderColor: derivativeColor,
            backgroundColor: `${derivativeColor}33`, // 20% opacity
            tension: 0.1,
            pointRadius: 0,
          },
        ],
      });
    } else {
      setChartData({ labels: [], datasets: [] });
    }
  }, [originalFunction, derivativeResult, variable, originalColor, derivativeColor]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          font: {
            size: 14,
          },
          color: 'rgb(107, 114, 128)', // gray-500 for dark mode
        },
      },
      title: {
        display: true,
        text: 'Gráfica de la Función y su Derivada',
        font: {
          size: 20,
          weight: 'bold',
        },
        color: 'rgb(55, 65, 81)', // gray-700 for dark mode
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: variable,
          font: {
            size: 16,
            weight: 'bold',
          },
          color: 'rgb(75, 85, 99)', // gray-600 for dark mode
        },
        grid: {
          color: 'rgba(0, 0, 0, 0.05)', // light grid
        },
        ticks: {
          color: 'rgb(107, 114, 128)', // gray-500 for dark mode
        }
      },
      y: {
        title: {
          display: true,
          text: 'f(x)',
          font: {
            size: 16,
            weight: 'bold',
          },
          color: 'rgb(75, 85, 99)', // gray-600 for dark mode
        },
        grid: {
          color: 'rgba(0, 0, 0, 0.05)', // light grid
        },
        ticks: {
          color: 'rgb(107, 114, 128)', // gray-500 for dark mode
        }
      },
    },
    animation: { // Añadimos opciones de animación
      duration: 1000, // Duración de la animación en milisegundos
      easing: 'easeInOutQuad', // Tipo de easing para la animación
      onProgress: function(animation) {
        // Puedes añadir lógica aquí si necesitas hacer algo durante la animación
      },
      onComplete: function(animation) {
        // Puedes añadir lógica aquí cuando la animación se complete
      }
    }
  };

  return (
    <motion.div
      className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-8 shadow-xl dark:bg-gray-800/90 dark:border-gray-700"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-3">
        <FaChartLine className="text-cyan-500 dark:text-cyan-400" />
        Gráfica 
      </h2>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
        <div className="flex items-center gap-2">
          <label htmlFor="originalColor" className="text-gray-700 dark:text-gray-300 font-medium">
            Función Original:
          </label>
          <input
            type="color"
            id="originalColor"
            value={originalColor}
            onChange={(e) => setOriginalColor(e.target.value)}
            className="w-10 h-10 rounded-full border-2 border-gray-300 dark:border-gray-600 cursor-pointer"
          />
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="derivativeColor" className="text-gray-700 dark:text-gray-300 font-medium">
            Función Derivada:
          </label>
          <input
            type="color"
            id="derivativeColor"
            value={derivativeColor}
            onChange={(e) => setDerivativeColor(e.target.value)}
            className="w-10 h-10 rounded-full border-2 border-gray-300 dark:border-gray-600 cursor-pointer"
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        {originalFunction && derivativeResult ? (
          <motion.div
            key="chart-content"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="relative h-96 w-full"
          >
            <Line ref={chartRef} data={chartData} options={options} />
          </motion.div>
        ) : (
          <motion.p
            key="no-chart"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="text-gray-500 dark:text-gray-400 text-lg"
          >
            Calcula una derivada para ver su gráfica. ¡No te quedes con la duda!
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default GraphComponent;