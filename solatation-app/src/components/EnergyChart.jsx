import styled from 'styled-components';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import { FaBolt } from 'react-icons/fa';
import { colors, typography, spacing, borderRadius, shadows } from '../styles/theme';
import { energyConsumption } from '../data/mockData';

const ChartContainer = styled.div`
  background-color: ${colors.cardBackground};
  border-radius: ${borderRadius.lg};
  padding: ${spacing.lg};
  margin: ${spacing.lg} ${spacing.md};
  box-shadow: ${shadows.card};
`;

const ChartHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: ${spacing.lg};
`;

const LeftSection = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${spacing.md};
`;

const IconCircle = styled.div`
  width: 48px;
  height: 48px;
  border-radius: ${borderRadius.full};
  background-color: ${colors.yellow};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const BoltIcon = styled(FaBolt)`
  color: ${colors.background};
  font-size: 24px;
`;

const TextSection = styled.div`
  display: flex;
  flex-direction: column;
`;

const LargeNumber = styled.div`
  font-size: ${typography.statLarge.fontSize};
  font-weight: ${typography.statLarge.fontWeight};
  line-height: ${typography.statLarge.lineHeight};
  color: ${colors.text.primary};
`;

const Label = styled.div`
  font-size: ${typography.bodySmall.fontSize};
  font-weight: ${typography.bodySmall.fontWeight};
  color: ${colors.text.tertiary};
  margin-top: ${spacing.xs};
`;

const Dropdown = styled.div`
  padding: ${spacing.sm} ${spacing.md};
  border-radius: ${borderRadius.sm};
  background-color: ${colors.border};
  font-size: ${typography.bodySmall.fontSize};
  color: ${colors.text.secondary};
  cursor: pointer;
`;

const ChartWrapper = styled.div`
  width: 100%;
  height: 200px;
  margin-top: ${spacing.md};
`;

const EnergyChart = () => {
  return (
    <ChartContainer>
      <ChartHeader>
        <LeftSection>
          <IconCircle>
            <BoltIcon />
          </IconCircle>
          <TextSection>
            <LargeNumber>{energyConsumption.total} kWh</LargeNumber>
            <Label>Electricity consumed</Label>
          </TextSection>
        </LeftSection>
        <Dropdown>Week</Dropdown>
      </ChartHeader>
      
      <ChartWrapper>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart 
            data={energyConsumption.dailyData}
            barGap={4}
            barCategoryGap="20%"
          >
            <CartesianGrid strokeDasharray="3 3" stroke={colors.border} vertical={false} />
            <XAxis 
              dataKey="day" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: colors.text.tertiary, fontSize: 12 }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: colors.text.tertiary, fontSize: 12 }}
              width={40}
            />
            <Bar 
              dataKey="production" 
              fill={colors.blue} 
              radius={[4, 4, 0, 0]}
              maxBarSize={20}
            />
            <Bar 
              dataKey="consumption" 
              fill={colors.purple} 
              radius={[4, 4, 0, 0]}
              maxBarSize={20}
            />
          </BarChart>
        </ResponsiveContainer>
      </ChartWrapper>
    </ChartContainer>
  );
};

export default EnergyChart;
