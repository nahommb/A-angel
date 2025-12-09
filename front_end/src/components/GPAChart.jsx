import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { motion } from 'framer-motion';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const GPAChart = ({ chartData, chartOptions }) => {
  // Consistent color scheme with your dashboard
  const colors = {
    primary: '#8b5cf6',       // Violet-500 (main line color)
    secondary: '#a78bfa',     // Violet-400 (hover effects)
    background: 'rgba(139, 92, 246, 0.15)', // Glassmorphism fill
    grid: 'rgba(255, 255, 255, 0.08)',     // Subtle grid
    text: '#e2e8f0',          // Light gray text
    tooltipBg: 'rgba(15, 23, 42, 0.95)'    // Dark tooltip
  };

  // Enhanced default options
  const defaultOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: colors.tooltipBg,
        titleColor: '#f8fafc',
        bodyColor: colors.text,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        displayColors: false,
        callbacks: {
          label: (context) => `${context.dataset.label}: ${context.raw.toFixed(2)} GPA`
        }
      }
    },
    scales: {
      x: {
        grid: { color: colors.grid, drawBorder: false },
        ticks: { color: colors.text }
      },
      y: {
        min: 2.0,
        max: 4.0,
        grid: { color: colors.grid, drawBorder: false },
        ticks: {
          color: colors.text,
          stepSize: 0.5,
          callback: (value) => value.toFixed(1)
        }
      }
    },
    elements: {
      line: {
        tension: 0.35,
        borderWidth: 3,
        borderColor: colors.primary
      },
      point: {
        radius: 5,
        hoverRadius: 8,
        backgroundColor: '#fff',
        borderColor: colors.primary,
        borderWidth: 2
      }
    }
  };

  // Merge custom options with defaults
  const options = {
    ...defaultOptions,
    ...chartOptions
  };

  // Add gradient fill to datasets
  const enhancedChartData = {
    ...chartData,
    datasets: chartData.datasets.map(dataset => ({
      ...dataset,
      backgroundColor: dataset.fill ? colors.background : 'transparent',
      borderColor: dataset.borderColor || colors.primary,
      pointBackgroundColor: '#fff',
      pointBorderColor: colors.primary
    }))
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="h-full w-full"
    >
      <Line 
        data={enhancedChartData} 
        options={options}
      />
    </motion.div>
  );
};

export default GPAChart;