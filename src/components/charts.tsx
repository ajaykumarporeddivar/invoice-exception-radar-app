'use client';

import React, { useRef, useEffect } from 'react';
import { Line, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { type ChartData } from '@/lib/types'; // Assuming ChartData from types

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler);

interface SparklineProps {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
}

export function Sparkline({ data, width = 100, height = 30, color = '#18181b' }: SparklineProps) {
  const chartData = {
    labels: data.map((_, i) => i),
    datasets: [
      {
        data: data,
        borderColor: color,
        borderWidth: 1.5,
        fill: false,
        pointRadius: 0,
        tension: 0.4,
      },
    ],
  };

  const options: any = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: false },
    },
    scales: {
      x: { display: false },
      y: { display: false },
    },
    layout: {
      padding: 0,
    },
    elements: {
      line: {
        borderColor: color,
      },
      point: {
        radius: 0,
      },
    },
  };

  return (
    <div style={{ width, height }}>
      <Line data={chartData} options={options} />
    </div>
  );
}

interface BarChartProps {
  data: ChartData;
  title?: string;
  className?: string;
}

export function BarChart({ data, title, className }: BarChartProps) {
  const chartOptions: any = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: !!title,
        text: title,
        align: 'start',
        font: {
          size: 16,
          weight: 'bold',
        },
        color: '#18181b', // zinc-900
        padding: {
          bottom: 15,
        },
      },
      tooltip: {
        mode: 'index' as const,
        intersect: false,
        backgroundColor: '#18181b', // zinc-900
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: '#3f3f46', // zinc-700
        borderWidth: 1,
        cornerRadius: 6,
        padding: 10,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#52525b', // zinc-600
        },
        border: {
          display: false,
        }
      },
      y: {
        grid: {
          color: '#e4e4e7', // zinc-200
        },
        ticks: {
          color: '#52525b', // zinc-600
          callback: function(value: string | number) {
            return '$' + value;
          },
        },
        border: {
          display: false,
        }
      },
    },
  };

  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: data.datasetLabel,
        data: data.data,
        backgroundColor: '#18181b', // primary action: bg-zinc-900
        hoverBackgroundColor: '#3f3f46', // hover:bg-zinc-700
        borderRadius: 4,
      },
    ],
  };

  return (
    <div className={className} style={{ height: '300px' }}>
      <Bar data={chartData} options={chartOptions} />
    </div>
  );
}