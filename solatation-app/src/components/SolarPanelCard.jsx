import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { colors, spacing, borderRadius, shadows, typography } from '../styles/theme';
import StatusBadge from './StatusBadge';
import StatCard from './StatCard';
import { solarPanelData } from '../data/mockData';
import { solarPanelSmallImage } from '../assets/images/placeholders';

const Card = styled.div`
  background-color: ${colors.cardBackground};
  border-radius: ${borderRadius.xl};
  box-shadow: ${shadows.card};
  padding: ${spacing.lg};
  margin: 0 ${spacing.lg} ${spacing.lg} ${spacing.lg};
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
  }

  &:active {
    transform: translateY(0);
  }
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: ${spacing.lg};
`;

const TitleSection = styled.div`
  display: flex;
  flex-direction: column;
`;

const Title = styled.div`
  font-size: ${typography.h3.fontSize};
  font-weight: ${typography.h3.fontWeight};
  color: ${colors.text.primary};
  margin-bottom: ${spacing.xs};
`;

const Subtitle = styled.div`
  font-size: ${typography.bodySmall.fontSize};
  color: ${colors.text.tertiary};
  margin-bottom: ${spacing.md};
`;

const PanelImage = styled.img`
  width: 120px;
  height: 120px;
  object-fit: contain;
  border-radius: ${borderRadius.md};
`;

const StatsContainer = styled.div`
  display: flex;
  gap: ${spacing.md};
  justify-content: space-between;
`;

const SolarPanelCard = () => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate('/analytics');
  };

  return (
    <Card onClick={handleCardClick}>
      <CardHeader>
        <TitleSection>
          <Title>{solarPanelData.name}</Title>
          <Subtitle>Total generation</Subtitle>
          <StatusBadge 
            text={`${solarPanelData.battery.percentage}% Battery`} 
            color={colors.green}
          />
        </TitleSection>
        <PanelImage src={solarPanelSmallImage} alt="Solar Panel" />
      </CardHeader>
      
      <StatsContainer>
        <StatCard 
          value={solarPanelData.stats.today} 
          label="Today" 
          unit="kWh"
        />
        <StatCard 
          value={solarPanelData.stats.thisMonth} 
          label="This month" 
          unit="kWh"
        />
        <StatCard 
          value={solarPanelData.stats.allTime} 
          label="All time" 
          unit="kWh"
        />
      </StatsContainer>
    </Card>
  );
};

export default SolarPanelCard;
