import React from 'react';
import { Todo } from '../../types'; 
import { styles } from '../../styles/index';

interface TodoItemProps {
  todo: Todo;
}

const TodoItem: React.FC<TodoItemProps> = React.memo(({ todo }) => {
    const titleStyle = todo.completed
      ? { ...styles.todoTitle, ...styles.todoCompleted }
      : styles.todoTitle;

    return (
      <div style={styles.todoItem}>

        <input
          type="checkbox"
          checked={todo.completed}
          style={styles.checkbox}
        />
        <span style={titleStyle}>
          {todo.title}
        </span>
      </div>
    );
});

export default TodoItem;
