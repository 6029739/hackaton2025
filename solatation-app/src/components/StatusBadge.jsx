import styled from 'styled-components';
import { colors, borderRadius, spacing } from '../styles/theme';

const Badge = styled.div`
  display: inline-flex;
  align-items: center;
  padding: ${spacing.sm} ${spacing.md};
  background-color: ${props => props.$bgColor || colors.green};
  color: ${colors.background};
  border-radius: ${borderRadius.lg};
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
`;

const StatusBadge = ({ text, color }) => {
  return (
    <Badge $bgColor={color}>
      {text}
    </Badge>
  );
};

export default StatusBadge;
