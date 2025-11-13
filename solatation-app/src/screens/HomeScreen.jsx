import styled from 'styled-components';
import { colors, spacing } from '../styles/theme';
import Header from '../components/Header';
import SolarPanelCard from '../components/SolarPanelCard';
import EnergyChart from '../components/EnergyChart';
import StatCard from '../components/StatCard';
import BottomNavigation from '../components/BottomNavigation';
import { energyDistribution } from '../data/mockData';

const ScreenContainer = styled.div`
  min-height: 100vh;
  background-color: ${colors.background};
  display: flex;
  flex-direction: column;
  width: 100%;
`;

const ContentArea = styled.div`
  flex: 1;
  padding-bottom: 80px;
`;

const EnergyDistributionSection = styled.div`
  display: flex;
  gap: ${spacing.md};
  padding: ${spacing.lg} ${spacing.lg};
  justify-content: space-between;
`;

const HomeScreen = () => {
  return (
    <ScreenContainer>
      <ContentArea>
        <Header />
        <SolarPanelCard />
        <EnergyChart />
        <EnergyDistributionSection>
          <StatCard value={energyDistribution.produce} label="Produce" unit="kWh" />
          <StatCard value={energyDistribution.exported} label="Exported" unit="kWh" />
          <StatCard value={energyDistribution.usedInBattery} label="Used in battery" unit="kWh" />
        </EnergyDistributionSection>
      </ContentArea>
      <BottomNavigation />
    </ScreenContainer>
  );
};

export default HomeScreen;
