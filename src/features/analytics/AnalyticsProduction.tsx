import './AnalyticsProduction.css';

interface SummaryCard {
  label: string;
  value: string;
  metric?: string;
}

const summaryCards: SummaryCard[] = [
  { label: 'Total Output', value: '156,320', metric: 'units' },
  { label: 'Avg OEE', value: '86.7%' },
  { label: 'Best Line', value: 'Line 1', metric: '94.2%' },
  { label: 'Worst Line', value: 'Line 4', metric: '78.1%' },
];

interface Product {
  name: string;
  unitProduced: number;
  defectRate: string;
  efficiency: string;
}

const topProducts: Product[] = [
  { name: 'Widget Pro 3000', unitProduced: 28500, defectRate: '0.2%', efficiency: '94.5%' },
  { name: 'MegaWidget X', unitProduced: 24100, defectRate: '0.3%', efficiency: '92.1%' },
  { name: 'SmartWidget', unitProduced: 19800, defectRate: '0.4%', efficiency: '88.3%' },
  { name: 'UltraWidget Plus', unitProduced: 18900, defectRate: '0.5%', efficiency: '86.7%' },
  { name: 'BasicWidget', unitProduced: 15200, defectRate: '0.6%', efficiency: '83.2%' },
];

interface DayData {
  day: string;
  value: number;
}

const weeklyData: DayData[] = [
  { day: 'Mon', value: 22500 },
  { day: 'Tue', value: 24100 },
  { day: 'Wed', value: 19800 },
  { day: 'Thu', value: 26300 },
  { day: 'Fri', value: 28500 },
  { day: 'Sat', value: 18700 },
  { day: 'Sun', value: 16420 },
];

const maxValue = Math.max(...weeklyData.map(d => d.value));

export function AnalyticsProduction() {
  return (
    <div className="analytics-production">
      <div className="analytics-production__header">
        <h1>Production Analytics</h1>
      </div>

      <div className="analytics-production__summary">
        {summaryCards.map((card) => (
          <div key={card.label} className="summary-card">
            <div className="summary-card__label">{card.label}</div>
            <div className="summary-card__value">{card.value}</div>
            {card.metric && <div className="summary-card__metric">{card.metric}</div>}
          </div>
        ))}
      </div>

      <section className="analytics-production__section">
        <h2>Weekly Production Trend</h2>
        <div className="chart-container">
          <div className="bar-chart">
            {weeklyData.map((data) => {
              const heightPercentage = (data.value / maxValue) * 100;
              return (
                <div key={data.day} className="bar-chart__column">
                  <div
                    className="bar-chart__bar"
                    style={{ height: `${heightPercentage}%` }}
                    title={`${data.day}: ${data.value.toLocaleString()} units`}
                  />
                  <div className="bar-chart__label">{data.day}</div>
                </div>
              );
            })}
          </div>
          <div className="chart-container__y-axis">
            <div className="y-axis-label">Max: {maxValue.toLocaleString()} units</div>
          </div>
        </div>
      </section>

      <section className="analytics-production__section">
        <h2>Top Products</h2>
        <table className="products-table">
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Units Produced</th>
              <th>Defect Rate</th>
              <th>Efficiency</th>
            </tr>
          </thead>
          <tbody>
            {topProducts.map((product) => (
              <tr key={product.name}>
                <td>{product.name}</td>
                <td>{product.unitProduced.toLocaleString()}</td>
                <td>{product.defectRate}</td>
                <td>{product.efficiency}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
