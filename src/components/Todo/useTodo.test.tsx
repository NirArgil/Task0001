import { renderHook, act } from '@testing-library/react';
import { useUserSelection } from '../../hooks/useUserSelection';
import { MemoryRouter } from 'react-router-dom';

const mockUsers = [
  { id: 1, name: 'user a', username: 'userA', email: 'usera@example.com' },
  { id: 2, name: 'user b', username: 'userB', email: 'userb@example.com' },
];

describe('useUserSelection', () => {
    const Wrapper = ({ children, initialEntries = ['/'] }: { children: React.ReactNode, initialEntries?: string[] }) => (
    <MemoryRouter initialEntries={initialEntries}>
      {children}
    </MemoryRouter>
  );
  
  test('should initialize with no selected user', () => {
    const { result } = renderHook(() => useUserSelection(mockUsers), { wrapper: Wrapper });

    expect(result.current.selectedUserId).toBeNull();
  });

  test('should allow selecting a user', () => {
    const { result } = renderHook(() => useUserSelection(mockUsers), { wrapper: Wrapper });

    act(() => {
      result.current.selectUser(2);
    });

    expect(result.current.selectedUserId).toBe(2);

    expect(result.current.selectedUser).toEqual(mockUsers[1]);
  });

  test('should allow unselecting the user', () => {
    const { result } = renderHook(() => useUserSelection(mockUsers), { wrapper: Wrapper });

    act(() => {
      result.current.selectUser(1);
    });

    expect(result.current.selectedUserId).toBe(1);

    act(() => {
      result.current.selectUser(null);
    });

    expect(result.current.selectedUserId).toBeNull();
    expect(result.current.selectedUser).toBeUndefined();
  });
});