import React from 'react';
import { styles } from '../../styles/index';

const NotFoundPage: React.FC = () => (
  <div style={{ ...styles.mainLayout, textAlign: 'center' }}>
    <h1 style={styles.title}>404 - לא נמצא</h1>
    <p style={styles.stateMessage}>הדף שביקשת לא קיים.</p>
    <a href="#/" style={{ color: '#3498db', textDecoration: 'underline' }}>חזור לדף הבית</a>
  </div>
);

export default NotFoundPage;
