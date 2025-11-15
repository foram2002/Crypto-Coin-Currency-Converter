import React, { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js';

ChartJS.register(
    CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend
);

const LineChart = ({ historyData, currency, isDemo, coinName }) => {
    const [chartData, setChartData] = useState({
        labels: [],
        datasets: [
            {
                label: `Price (${currency.symbol})`,
                data: [],
                borderColor: 'rgb(59, 130, 246)',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                tension: 0.4,
                borderWidth: 3,
                pointBackgroundColor: 'rgb(59, 130, 246)',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6
            }
        ]
    });

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { position: 'top' },
            title: {
                display: true,
                text: `${coinName || 'Cryptocurrency'} Price Chart (7 Days) ${isDemo ? '(Demo Data)' : ''}`,
                color: isDemo ? '#666' : '#333'
            },
            tooltip: { mode: 'index', intersect: false }
        },
        scales: {
            x: { display: true, title: { display: true, text: 'Date' } },
            y: {
                display: true,
                title: { display: true, text: `Price (${currency.symbol})` },
                beginAtZero: false
            }
        },
        interaction: { intersect: false, mode: 'nearest' }
    };

    useEffect(() => {
        if (historyData?.prices && historyData.prices.length > 0) {
            
            const labels = historyData.prices.map(item => 
                new Date(item[0]).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
            );

            const data = historyData.prices.map(item => item[1]);

            setChartData(prevData => ({
                labels,
                datasets: [
                    {
                        ...prevData.datasets[0], 
                        label: `Price (${currency.symbol}) ${isDemo ? '(Demo)' : ''}`,
                        data,
                        borderColor: isDemo ? 'rgb(156, 163, 175)' : 'rgb(59, 130, 246)',
                        backgroundColor: isDemo ? 'rgba(156, 163, 175, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                        pointBackgroundColor: isDemo ? 'rgb(156, 163, 175)' : 'rgb(59, 130, 246)',
                    }
                ]
            }));
        } else {
             setChartData(prevData => ({
                labels: [],
                datasets: [{ ...prevData.datasets[0], data: [], label: `Price (${currency.symbol})` }]
             }));
        }
    }, [historyData, currency.symbol, isDemo, coinName]); 

    return (
        <div className="line-chart-container" style={{ height: '400px', width: '100%' }}>
            {chartData.labels.length > 0 ? (
                <Line data={chartData} options={options} />
            ) : (
                <p style={{ textAlign: 'center', padding: '50px', color: '#888' }}>
                    Loading chart data or data is unavailable...
                </p>
            )}
            
            {isDemo && (
                <div className="chart-demo-notice">
                    <small>Chart showing sample data for demonstration</small>
                </div>
            )}
        </div>
    );
};

export default LineChart;