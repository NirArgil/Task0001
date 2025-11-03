import React from 'react';
import { styles } from '../../styles';

const ErrorState: React.FC<{ message: string }> = ({ message }) => (
  <div style={{ ...styles.stateMessage, color: '#e74c3c' }}>
    <span style={{ fontSize: '2rem', display: 'block', marginBottom: '10px' }}>⚠️</span>
    שגיאה: {message}
  </div>
);

export default ErrorState;
