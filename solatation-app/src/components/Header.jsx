import styled from 'styled-components';
import { FiBell } from 'react-icons/fi';
import { colors, spacing, typography } from '../styles/theme';
import { userData } from '../data/mockData';
import { profilePhotoImage } from '../assets/images/placeholders';

const HeaderContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${spacing.lg} ${spacing.lg} ${spacing.md} ${spacing.lg};
`;

const WelcomeSection = styled.div`
  display: flex;
  flex-direction: column;
`;

const WelcomeText = styled.div`
  font-size: ${typography.bodySmall.fontSize};
  color: ${colors.text.tertiary};
  margin-bottom: ${spacing.xs};
`;

const UserName = styled.div`
  font-size: ${typography.h3.fontSize};
  font-weight: ${typography.h3.fontWeight};
  color: ${colors.text.primary};
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.md};
`;

const BellIcon = styled(FiBell)`
  font-size: 24px;
  color: ${colors.text.primary};
  cursor: pointer;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 0.7;
  }
`;

const ProfilePhoto = styled.img`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
  cursor: pointer;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.05);
  }
`;

const Header = () => {
  return (
    <HeaderContainer>
      <WelcomeSection>
        <WelcomeText>Welcome back,</WelcomeText>
        <UserName>{userData.name}</UserName>
      </WelcomeSection>
      <RightSection>
        <BellIcon />
        <ProfilePhoto src={profilePhotoImage} alt={userData.name} />
      </RightSection>
    </HeaderContainer>
  );
};

export default Header;
