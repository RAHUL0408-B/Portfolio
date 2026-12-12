// Loaded lazily from Skills.jsx so chart.js (~200 KB) stays out of the initial bundle.
import { Radar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
} from 'chart.js';
import { resumeData } from '../data/resumeData';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

const radarData = {
  labels: resumeData.skills.radar.labels,
  datasets: [
    {
      label: 'Proficiency (%)',
      data: resumeData.skills.radar.data,
      backgroundColor: 'rgba(0, 212, 255, 0.15)',
      borderColor: '#00D4FF',
      borderWidth: 2,
      pointBackgroundColor: '#00D4FF',
      pointBorderColor: 'var(--bg-color)',
      pointHoverBackgroundColor: '#39FF14',
      pointHoverBorderColor: 'var(--bg-color)',
      pointRadius: 4,
    },
  ],
};

const radarOptions = {
  scales: {
    r: {
      angleLines: { color: 'rgba(30, 45, 69, 0.4)' },
      grid:       { color: 'rgba(30, 45, 69, 0.4)' },
      pointLabels: {
        display: false
      },
      ticks: { display: false, maxTicksLimit: 5 },
      suggestedMin: 50,
      suggestedMax: 100,
    },
  },
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: '#0D1421',
      titleFont: { family: 'Outfit', size: 12, weight: 'bold' },
      bodyFont: { family: 'JetBrains Mono', size: 12 },
      borderColor: '#1E2D45',
      borderWidth: 1,
      displayColors: false,
    },
  },
  responsive: true,
  maintainAspectRatio: false,
};

export default function SkillsRadar() {
  return <Radar data={radarData} options={radarOptions} />;
}
