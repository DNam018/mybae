import './Charts.css';

export function Charts() {
  return (
    <section className="charts" id="charts">
      <div className="container">
        <h2 className="section-title">How Together?</h2>
        <div className="charts-grid">
          <div className="chart-card">
            <h3 className="chart-title">Bar Chart</h3>
            <div className="chart-placeholder bar-chart"></div>
          </div>
          <div className="chart-card">
            <h3 className="chart-title">Pie Chart</h3>
            <div className="chart-placeholder pie-chart"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
