import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { colors, typography, spacing, borderRadius, shadows } from '../styles/theme';
import { houseSolarImage } from '../assets/images/placeholders';

// Status Bar Component
const StatusBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${spacing.sm} ${spacing.lg};
  font-size: 14px;
  font-weight: 600;
  color: ${colors.text.primary};
`;

const StatusLeft = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.xs};
`;

const StatusRight = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.xs};
`;

// Logo Component
const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  padding: ${spacing.lg};
`;

const LogoIcon = styled.div`
  width: 32px;
  height: 32px;
  background: linear-gradient(135deg, ${colors.green} 0%, ${colors.blue} 100%);
  border-radius: ${borderRadius.sm};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 700;
  font-size: 18px;
`;

const LogoText = styled.span`
  font-size: 20px;
  font-weight: 700;
  color: ${colors.text.primary};
`;

// Main Container
const Container = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: ${colors.background};
  position: relative;
`;

const Content = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: ${spacing.xl} ${spacing.lg};
  padding-top: ${spacing.lg};
`;

// Heading and Subtitle
const Heading = styled.h1`
  font-size: ${typography.h1.fontSize};
  font-weight: ${typography.h1.fontWeight};
  line-height: ${typography.h1.lineHeight};
  color: ${colors.text.primary};
  margin: 0;
  margin-bottom: ${spacing.md};
  max-width: 320px;
`;

const Subtitle = styled.p`
  font-size: ${typography.body.fontSize};
  font-weight: ${typography.body.fontWeight};
  line-height: ${typography.body.lineHeight};
  color: ${colors.text.tertiary};
  margin: 0;
  margin-bottom: ${spacing.xxl};
  max-width: 300px;
`;

// Image Container
const ImageContainer = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${borderRadius.xl};
  margin: ${spacing.lg} 0;
  min-height: 300px;
  position: relative;
  overflow: hidden;
`;

const HouseImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: contain;
`;

// Bottom Section
const BottomSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${spacing.lg};
  padding-bottom: ${spacing.xl};
`;

// Pagination Dots
const PaginationDots = styled.div`
  display: flex;
  gap: ${spacing.sm};
`;

const Dot = styled.div`
  width: 8px;
  height: 8px;
  border-radius: ${borderRadius.full};
  background-color: ${props => props.$active ? colors.text.primary : colors.inactive};
  transition: background-color 0.3s ease;
`;

// Next Button
const NextButton = styled.button`
  width: 56px;
  height: 56px;
  border-radius: ${borderRadius.full};
  background-color: ${colors.text.primary};
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: ${shadows.button};
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.05);
  }

  &:active {
    transform: scale(0.95);
  }
`;

const ArrowIcon = styled.svg`
  width: 24px;
  height: 24px;
  fill: none;
  stroke: white;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
`;

const OnboardingScreen = () => {
  const navigate = useNavigate();

  const handleNext = () => {
    navigate('/');
  };

  return (
    <Container>
      {/* Status Bar */}
      <StatusBar>
        <StatusLeft>
          <span>9:41</span>
        </StatusLeft>
        <StatusRight>
          <span>📶</span>
          <span>📡</span>
          <span>🔋</span>
        </StatusRight>
      </StatusBar>

      {/* Logo */}
      <Logo>
        <LogoIcon>S</LogoIcon>
        <LogoText>Solatation</LogoText>
      </Logo>

      {/* Main Content */}
      <Content>
        <Heading>Handle the energy you produce</Heading>
        <Subtitle>
          Enjoy independent electricity and monitor your solar panel performance in real-time
        </Subtitle>

        {/* 3D House Image */}
        <ImageContainer>
          <HouseImage src={houseSolarImage} alt="House with solar panels" />
        </ImageContainer>
      </Content>

      {/* Bottom Section with Pagination and Next Button */}
      <BottomSection>
        <PaginationDots>
          <Dot $active={true} />
          <Dot $active={false} />
          <Dot $active={false} />
        </PaginationDots>

        <NextButton onClick={handleNext}>
          <ArrowIcon viewBox="0 0 24 24">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </ArrowIcon>
        </NextButton>
      </BottomSection>
    </Container>
  );
};

export default OnboardingScreen;
