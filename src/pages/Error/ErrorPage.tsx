import React from 'react';
import { styles } from '../../styles/index';

const ErrorPage: React.FC = () => (
    <div style={{ ...styles.mainLayout, textAlign: 'center' }}>
      <h1 style={styles.title}>שגיאת אפליקציה</h1>
      <p style={styles.stateMessage}>אירעה שגיאה בלתי צפויה. אנא נסה לרענן את הדף.</p>
    </div>
  );

export default ErrorPage;
