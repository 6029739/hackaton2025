import styled from 'styled-components';
import { useNavigate, useLocation } from 'react-router-dom';
import { AiOutlineHome } from 'react-icons/ai';
import { BiLayer } from 'react-icons/bi';
import { HiOutlineChartPie } from 'react-icons/hi';
import { IoSettingsOutline } from 'react-icons/io5';
import { colors, spacing, shadows } from '../styles/theme';

const NavContainer = styled.nav`
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  max-width: 390px;
  width: 100%;
  display: flex;
  justify-content: space-around;
  align-items: center;
  background-color: ${colors.background};
  border-top: 1px solid ${colors.border};
  padding: ${spacing.md} ${spacing.lg};
  box-shadow: ${shadows.header};
  z-index: 1000;
`;

const NavItem = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${spacing.xs};
  background: none;
  border: none;
  cursor: pointer;
  padding: ${spacing.xs};
  transition: all 0.2s ease;
  
  &:hover {
    opacity: 0.7;
  }
`;

const IconWrapper = styled.div`
  font-size: 24px;
  color: ${props => props.$isActive ? colors.text.primary : colors.text.tertiary};
`;

const Label = styled.span`
  font-size: 12px;
  font-weight: ${props => props.$isActive ? '600' : '400'};
  color: ${props => props.$isActive ? colors.text.primary : colors.text.tertiary};
`;

const BottomNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: AiOutlineHome },
    { path: '/panels', label: 'Panels', icon: BiLayer },
    { path: '/statistic', label: 'Statistic', icon: HiOutlineChartPie },
    { path: '/settings', label: 'Settings', icon: IoSettingsOutline }
  ];

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <NavContainer>
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        const Icon = item.icon;
        
        return (
          <NavItem 
            key={item.path} 
            onClick={() => handleNavigation(item.path)}
          >
            <IconWrapper $isActive={isActive}>
              <Icon />
            </IconWrapper>
            <Label $isActive={isActive}>{item.label}</Label>
          </NavItem>
        );
      })}
    </NavContainer>
  );
};

export default BottomNavigation;
