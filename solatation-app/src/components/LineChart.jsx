import styled from 'styled-components';
import { LineChart as RechartsLineChart, Line, YAxis, ResponsiveContainer, CartesianGrid } from 'recharts';
import { colors, spacing, typography } from '../styles/theme';

const ChartContainer = styled.div`
  padding: ${spacing.lg};
`;

const ChartHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${spacing.lg};
`;

const TotalValue = styled.div`
  font-size: ${typography.statLarge.fontSize};
  font-weight: ${typography.statLarge.fontWeight};
  color: ${colors.text.primary};
`;

const Dropdown = styled.div`
  padding: ${spacing.sm} ${spacing.md};
  background-color: #F9FAFB;
  border-radius: 8px;
  font-size: 14px;
  color: ${colors.text.secondary};
  cursor: pointer;
`;

const ChartTitle = styled.div`
  font-size: 16px;
  color: ${colors.text.tertiary};
  margin-bottom: ${spacing.sm};
`;

const LineChart = ({ data, totalValue, title }) => {
  return (
    <ChartContainer>
      <ChartTitle>{title}</ChartTitle>
      <ChartHeader>
        <TotalValue>{totalValue}</TotalValue>
        <Dropdown>Week ▼</Dropdown>
      </ChartHeader>
      
      <ResponsiveContainer width="100%" height={200}>
        <RechartsLineChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={colors.blue} stopOpacity={0.3}/>
              <stop offset="95%" stopColor={colors.blue} stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
          <YAxis 
            ticks={[150, 300, 450]}
            tickFormatter={(value) => `${value} kWh`}
            axisLine={false}
            tickLine={false}
            tick={{ fill: colors.text.tertiary, fontSize: 12 }}
          />
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke={colors.blue} 
            strokeWidth={3}
            fill="url(#colorValue)"
            dot={false}
          />
        </RechartsLineChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
};

export default LineChart;
