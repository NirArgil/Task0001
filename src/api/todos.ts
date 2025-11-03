import { Todo } from '../types';
import { BASE_URL } from '../config';

/**
 * Fetches TODOs for a specific user ID.
 */
export const fetchTodos = async (userId: number): Promise<Todo[]> => {
    const response = await fetch(`${BASE_URL}/users/${userId}/todos`);
    if (!response.ok) {
        throw new Error(`Failed to fetch TODOs for user ${userId}`);
    }
    return response.json();
};
