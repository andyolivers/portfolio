import React from 'react';
import { ConfigProvider } from 'antd';
import { Resume } from './components/resume/Resume';

const theme = {
  token: {
    colorPrimary: '#6366f1',
    fontFamily: 'Manrope, sans-serif',
  },
};

const App = () => (
  <ConfigProvider theme={theme}>
    <Resume />
  </ConfigProvider>
);

export default App;
