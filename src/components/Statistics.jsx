import { useEffect, useState } from 'react';
import './Statistics.css';

export function Statistics() {
  const [duration, setDuration] = useState({
    days: '0',
    hours: '00',
    minutes: '00',
    seconds: '00'
  });

  useEffect(() => {
    const startDate = new Date('2024-03-30T00:00:00');

    const updateDuration = () => {
      const now = new Date();
      const diff = Math.max(0, now - startDate);
      const seconds = Math.floor(diff / 1000);
      const days = Math.floor(seconds / 86400);
      const hours = Math.floor((seconds % 86400) / 3600);
      const minutes = Math.floor((seconds % 3600) / 60);
      const secs = seconds % 60;

      setDuration({
        days: String(days),
        hours: String(hours).padStart(2, '0'),
        minutes: String(minutes).padStart(2, '0'),
        seconds: String(secs).padStart(2, '0')
      });
    };

    updateDuration();
    const timer = setInterval(updateDuration, 1000);
    return () => clearInterval(timer);
  }, []);

  const stats = [
    { label: 'Days', value: duration.days },
    { label: 'Hours', value: duration.hours },
    { label: 'Minutes', value: duration.minutes },
    { label: 'Seconds', value: duration.seconds }
  ];

  return (
    <section className="statistics" id="stats">
      <div className="container">
        <h2 className="section-title">Time Together</h2>
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
