import styled from 'styled-components';

export const Card = styled.section`
  position: relative;
  border-radius: ${({ theme }) => theme.radius.lg};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background:
    linear-gradient(180deg, rgba(23, 43, 82, 0.78) 0%, rgba(18, 34, 66, 0.94) 100%),
    ${({ theme }) => theme.gradients.cardGlow};
  box-shadow: ${({ theme }) => theme.colors.shadow};
  backdrop-filter: blur(16px);
`;
