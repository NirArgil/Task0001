import React from 'react';
import { styles } from '../../styles'

const LoadingState: React.FC = () => (
  <div style={styles.stateMessage}>
    <div style={styles.spinner as React.CSSProperties}></div>
    טוען נתונים...
  </div>
);

export default LoadingState;
