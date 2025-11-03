import { User } from '../types';
import { BASE_URL } from '../config';

/**
 * Fetches the list of users from the API.
 */
export const fetchUsers = async (): Promise<User[]> => {
  const response = await fetch(`${BASE_URL}/users`);
  if (!response.ok) {
    throw new Error('Failed to fetch users');
  }
  return response.json();
};
