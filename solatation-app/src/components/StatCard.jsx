import styled from 'styled-components';
import { colors, borderRadius, spacing, typography } from '../styles/theme';

const Card = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${spacing.md};
  background-color: ${colors.border};
  border-radius: ${borderRadius.md};
  min-width: 100px;
`;

const Value = styled.div`
  font-size: ${typography.statMedium.fontSize};
  font-weight: ${typography.statMedium.fontWeight};
  line-height: ${typography.statMedium.lineHeight};
  color: ${colors.text.primary};
  margin-bottom: ${spacing.xs};
`;

const Label = styled.div`
  font-size: ${typography.statLabel.fontSize};
  font-weight: ${typography.statLabel.fontWeight};
  color: ${typography.statLabel.color};
  text-align: center;
`;

const StatCard = ({ value, label, unit }) => {
  return (
    <Card>
      <Value>
        {value}{unit && ` ${unit}`}
      </Value>
      <Label>{label}</Label>
    </Card>
  );
};

export default StatCard;
