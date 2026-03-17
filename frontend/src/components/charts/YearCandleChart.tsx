// src/components/charts/ProfessionalMonthChart.tsx
import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const ProfessionalMonthChart: React.FC = () => {
  const labels = [
    'ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני',
    'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'
  ];

  const data = {
    labels,
    datasets: [
      {
        label: 'הוצאות',
        data: [3000, 2800, 2500, 2700, 3200, 3000, 3100, 2900, 2800, 3000, 3100, 3300],
        backgroundColor: '#f44336',
      },
      {
        label: 'הכנסות',
        data: [5000, 4800, 4700, 5100, 5300, 5200, 5000, 5400, 5500, 5600, 5700, 6000],
        backgroundColor: '#4caf50',
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            return `${context.dataset.label}: ₪${context.raw}`;
          }
        }
      },
      title: {
        display: true,
        text: 'גרף הוצאות והכנסות – שנה נוכחית',
        font: {
          size: 20
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value: any) {
            return `₪${value}`;
          }
        }
      }
    }
  };

  return <Bar data={data} options={options} />;
};

export default ProfessionalMonthChart;