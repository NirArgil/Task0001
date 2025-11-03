export const styles = {
  appContainer: {
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f4f7f9',
    minHeight: '100vh',
  },
  mainLayout: {
    display: 'flex',
    flexDirection: 'column' as 'column',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px',
  },
  desktopLayout: {
    display: 'grid',
    gridTemplateColumns: '1fr 2fr', // Grid layout for desktop
    gap: '30px',
    padding: '30px 20px',
  },
  // Typography and States
  title: {
    fontSize: '2.5rem',
    color: '#2c3e50',
    marginBottom: '20px',
    textAlign: 'center' as 'center',
    borderBottom: '2px solid #3498db',
    paddingBottom: '10px',
  },
  stateMessage: {
    textAlign: 'center' as 'center',
    padding: '50px',
    fontSize: '1.2rem',
    color: '#7f8c8d',
  },
  spinner: {
    border: '4px solid rgba(0, 0, 0, 0.1)',
    borderLeftColor: '#3498db',
    borderRadius: '50%',
    width: '40px',
    height: '40px',
    animation: 'spin 1s linear infinite',
    margin: '20px auto',
  },
  '@keyframes spin': { from: { transform: 'rotate(0deg)' }, to: { transform: 'rotate(360deg)' } },
  // User List styles
  userList: {
    display: 'flex',
    flexDirection: 'column' as 'column',
    gap: '15px',
    backgroundColor: '#ffffff',
    padding: '20px',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
    alignSelf: 'flex-start',
    maxHeight: 'calc(100vh - 100px)',
    overflowY: 'auto' as 'auto',
  },
  userCard: {
    padding: '18px',
    borderRadius: '8px',
    borderRight: '5px solid transparent', // Changed to right for RTL
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    backgroundColor: '#ecf0f1',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)',
  },
  userCardActive: {
    backgroundColor: '#d6eaf8',
    borderRightColor: '#3498db',
    transform: 'translateX(-5px)', // Adjusted for RTL
    boxShadow: '0 4px 8px rgba(52, 152, 219, 0.2)',
  },
  userCardContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardName: {
    fontWeight: 'bold' as 'bold',
    fontSize: '1.1rem',
    color: '#2c3e50',
  },
  cardUsername: {
    fontSize: '0.9rem',
    color: '#7f8c8d',
  },
  cardButton: {
    padding: '8px 15px',
    backgroundColor: '#2ecc71',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: '600' as '600',
    transition: 'background-color 0.3s',
  },
  // TODO List styles
  todoView: {
    backgroundColor: '#ffffff',
    padding: '30px',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
  },
  filterContainer: {
    marginBottom: '20px',
    padding: '15px',
    borderBottom: '1px solid #bdc3c7',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  todoItem: {
    display: 'flex',
    alignItems: 'center',
    padding: '15px 0',
    borderBottom: '1px dotted #ecf0f1',
    transition: 'opacity 0.3s',
  },
  todoTitle: {
    marginRight: '10px', // Adjusted for RTL
    flexGrow: 1,
    color: '#34495e',
    fontSize: '1rem',
  },
  todoCompleted: {
    textDecoration: 'line-through',
    color: '#bdc3c7',
  },
  checkbox: {
    transform: 'scale(1.2)',
  }
};
