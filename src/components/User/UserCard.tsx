import React from 'react';
import { User } from '../../types'; 
import { styles } from '../../styles/index';

interface UserCardProps {
  user: User;
  onSelect: (id: number) => void;
  isActive: boolean;
}

const UserCard: React.FC<UserCardProps> = ({ user, onSelect, isActive }) => {
  const cardStyle = isActive ? { ...styles.userCard, ...styles.userCardActive } : styles.userCard;

  return (
    <div style={cardStyle} onClick={() => onSelect(user.id)}>
      <div style={styles.userCardContent}>
        <div>
          <div style={styles.cardName}>{user.name}</div>
          <div style={styles.cardUsername}>@{user.username}</div>
        </div>
        <button
          style={styles.cardButton}
          onClick={(e) => { e.stopPropagation(); onSelect(user.id); }}
        >
          הצג מטלות
        </button>
      </div>
    </div>
  );
};

export default UserCard;
