import React from 'react';
import styled, { ThemeProvider } from 'styled-components';
import { theme } from './theme';
import './App.css';

const Container = styled.div`
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  font-family: ${({ theme }) => theme.font.body};
`;

const Heading = styled.h1`
  color: ${({ theme }) => theme.colors.primary};
  font-family: ${({ theme }) => theme.font.heading};
`;

const Subtext = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-top: 0.5rem;
`;

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Container>
        <Heading>🌙 Welcome to Aluna</Heading>
        <Subtext>Your wellness journey begins here.</Subtext>
      </Container>
    </ThemeProvider>
  );
}

export default App;
