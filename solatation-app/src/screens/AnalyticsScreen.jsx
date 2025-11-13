import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiMoreVertical } from 'react-icons/fi';
import { colors, spacing, borderRadius, typography } from '../styles/theme';
import StatusBadge from '../components/StatusBadge';
import LineChart from '../components/LineChart';
import { solarPanelData, weeklyProduction } from '../data/mockData';
import { solarPanelImage } from '../assets/images/placeholders';

const ScreenContainer = styled.div`
  min-height: 100vh;
  background-color: ${colors.background};
  display: flex;
  flex-direction: column;
  width: 100%;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${spacing.lg} ${spacing.lg};
  position: relative;
`;

const BackButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${spacing.sm};
  color: ${colors.text.primary};
  font-size: 24px;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 0.7;
  }
`;

const HeaderTitle = styled.h1`
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  font-size: ${typography.h3.fontSize};
  font-weight: ${typography.h3.fontWeight};
  margin: 0;
  color: ${colors.text.primary};
`;

const MenuButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${spacing.sm};
  color: ${colors.text.primary};
  font-size: 24px;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 0.7;
  }
`;

const PanelInfoSection = styled.div`
  padding: 0 ${spacing.lg} ${spacing.lg};
`;

const PanelTitle = styled.h2`
  font-size: ${typography.h2.fontSize};
  font-weight: ${typography.h2.fontWeight};
  margin: 0 0 ${spacing.sm} 0;
  color: ${colors.text.primary};
`;

const PanelSubtitle = styled.p`
  font-size: ${typography.body.fontSize};
  color: ${colors.text.tertiary};
  margin: 0 0 ${spacing.md} 0;
`;

const StatusContainer = styled.div`
  margin-bottom: ${spacing.lg};
`;

const PanelImageContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: ${spacing.xl} ${spacing.lg};
  margin-bottom: ${spacing.lg};
`;

const PanelImage = styled.img`
  width: 280px;
  height: 280px;
  object-fit: contain;
  border-radius: ${borderRadius.lg};
`;

const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${spacing.md};
  padding: 0 ${spacing.lg} ${spacing.xl};
`;

const MetricCard = styled.div`
  background-color: #F9FAFB;
  border-radius: ${borderRadius.md};
  padding: ${spacing.md};
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
`;

const MetricValue = styled.div`
  font-size: ${typography.statMedium.fontSize};
  font-weight: ${typography.statMedium.fontWeight};
  color: ${colors.text.primary};
  line-height: ${typography.statMedium.lineHeight};
`;

const MetricLabel = styled.div`
  font-size: ${typography.statLabel.fontSize};
  font-weight: ${typography.statLabel.fontWeight};
  color: ${colors.text.tertiary};
`;

const AnalyticsScreen = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate('/');
  };

  const handleMenu = () => {
    console.log('Menu button clicked');
  };

  return (
    <ScreenContainer>
      <Header>
        <BackButton onClick={handleBack}>
          <FiArrowLeft />
        </BackButton>
        <HeaderTitle>Analisyst</HeaderTitle>
        <MenuButton onClick={handleMenu}>
          <FiMoreVertical />
        </MenuButton>
      </Header>

      <PanelInfoSection>
        <PanelTitle>{solarPanelData.name}</PanelTitle>
        <PanelSubtitle>{solarPanelData.model}</PanelSubtitle>
        <StatusContainer>
          <StatusBadge text="Active status" color={colors.active} />
        </StatusContainer>
      </PanelInfoSection>

      <PanelImageContainer>
        <PanelImage src={solarPanelImage} alt="Solar Panel 3D" />
      </PanelImageContainer>

      <MetricsGrid>
        <MetricCard>
          <MetricValue>{solarPanelData.metrics.batteryCapacity} kWh</MetricValue>
          <MetricLabel>Battery capacity</MetricLabel>
        </MetricCard>
        <MetricCard>
          <MetricValue>{solarPanelData.metrics.chargingTime.hours}hr {solarPanelData.metrics.chargingTime.minutes}min</MetricValue>
          <MetricLabel>Charging time</MetricLabel>
        </MetricCard>
        <MetricCard>
          <MetricValue>{solarPanelData.metrics.totalCharging} kWh</MetricValue>
          <MetricLabel>Total charging</MetricLabel>
        </MetricCard>
        <MetricCard>
          <MetricValue>{solarPanelData.metrics.toHome} kWh</MetricValue>
          <MetricLabel>To home</MetricLabel>
        </MetricCard>
        <MetricCard>
          <MetricValue>{solarPanelData.metrics.toPowerwall} kWh</MetricValue>
          <MetricLabel>To powerwall</MetricLabel>
        </MetricCard>
        <MetricCard>
          <MetricValue>{solarPanelData.metrics.toGrid} kWh</MetricValue>
          <MetricLabel>To grid</MetricLabel>
        </MetricCard>
      </MetricsGrid>

      <LineChart 
        data={weeklyProduction}
        totalValue="729,80 kWh"
        title="Total energy production"
      />
    </ScreenContainer>
  );
};

export default AnalyticsScreen;
