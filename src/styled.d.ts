// styled.d.ts
import 'styled-components';

declare module 'styled-components' {
  export interface DefaultTheme {
    colors: {
      primary: string;
      secondary: string;
      background: string;
      surface: string;
      text: string;
      textSecondary: string;
      accentPositive: string;
      accentAlert: string;
    };
    font: {
      heading: string;
      body: string;
      data: string;
    };
    radius: number;
    spacing: number;
  }
}
