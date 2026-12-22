'use client';

import { Tooltip } from '@/components/ui';
import { REVENUE_CHART_DATA } from '../data/dashboardMock';
import './DashboardWidgets.scss';

export function RevenueOverviewChart() {
  return (
    <div className="nova-chart-placeholder" role="img" aria-label="Monthly revenue vs target chart">
      <div className="nova-chart-placeholder__bars">
        {REVENUE_CHART_DATA.map((item) => (
          <div key={item.month} className="nova-chart-placeholder__col">
            <div className="nova-chart-placeholder__bar-pair">
              <Tooltip content={`${item.month} Revenue: $${item.revenue}k`}>
                <div
                  className="nova-chart-placeholder__bar nova-chart-placeholder__bar--primary"
                  style={{ height: `${item.revenue}%` }}
                />
              </Tooltip>
              <Tooltip content={`${item.month} Target: $${item.target}k`}>
                <div
                  className="nova-chart-placeholder__bar nova-chart-placeholder__bar--secondary"
                  style={{ height: `${item.target}%` }}
                />
              </Tooltip>
            </div>
            <span className="nova-chart-placeholder__label">{item.month}</span>
          </div>
        ))}
      </div>

      <div className="nova-chart-placeholder__legend">
        <span className="nova-chart-placeholder__legend-item">
          <span className="nova-chart-placeholder__swatch nova-chart-placeholder__swatch--primary" />
          Actual Revenue
        </span>
        <span className="nova-chart-placeholder__legend-item">
          <span className="nova-chart-placeholder__swatch nova-chart-placeholder__swatch--secondary" />
          Projected Target
        </span>
      </div>
    </div>
  );
}
