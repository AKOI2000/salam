function DashboardLeadsSummaryCard({ heading, data, icon, index }) {
  const hasPercentage = typeof data.percentage === "number";
  const isPositive = hasPercentage && data.percentage > 0;
  const isNegative = hasPercentage && data.percentage < 0;
  const variant = ((Number(index) || 1) - 1) % 4 + 1;

  return (
    <div className={`leads-summary-card leads-summary-card--v${variant}`}>
      <div className="leads-summary-card_top">
        <span className="leads-summary-card_pill">{heading}</span>
        <div className="leads-summary-card_icon">{icon}</div>
      </div>

      <div className="leads-summary-card_figures">
        <h3>{data.total}</h3>
      </div>

      <div className="leads-summary-card_percentage">
        {isPositive && (
          <p>
            <span className="trend-pill trend-pill--up">
              +{data.percentage}%
            </span>
            <span>vs last month</span>
          </p>
        )}
        {isNegative && (
          <p>
            <span className="trend-pill trend-pill--down">
              -{Math.abs(data.percentage)}%
            </span>
            <span>vs last month</span>
          </p>
        )}
        {hasPercentage && data.percentage === 0 && (
          <p>
            <span className="trend-pill trend-pill--flat">0%</span>
            <span>vs last month</span>
          </p>
        )}
        {!hasPercentage && (
          <p className="trend-muted">Active studio portfolio</p>
        )}
      </div>
    </div>
  );
}

export default DashboardLeadsSummaryCard;
