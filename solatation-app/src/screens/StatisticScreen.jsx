import styled from 'styled-components';
import { colors, spacing, typography } from '../styles/theme';
import BottomNavigation from '../components/BottomNavigation';

const ScreenContainer = styled.div`
  min-height: 100vh;
  background-color: ${colors.background};
  display: flex;
  flex-direction: column;
`;

const ContentArea = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-bottom: 80px;
`;

const PlaceholderText = styled.div`
  font-size: ${typography.h2.fontSize};
  font-weight: ${typography.h2.fontWeight};
  color: ${colors.text.tertiary};
  text-align: center;
  padding: ${spacing.xl};
`;

const StatisticScreen = () => {
  return (
    <ScreenContainer>
      <ContentArea>
        <PlaceholderText>Statistic Screen<br/>Coming Soon</PlaceholderText>
      </ContentArea>
      <BottomNavigation />
    </ScreenContainer>
  );
};

export default StatisticScreen;
