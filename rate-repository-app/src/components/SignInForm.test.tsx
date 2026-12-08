
import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import {
  render,
  screen,
  waitFor,
  userEvent,
} from '@testing-library/react-native';
import SignInForm, { type SignInFormValues } from './SignInForm';

describe('SignInForm', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('calls onSubmit with the correct credentials', async () => {
    const onSubmit = jest.fn<(values: SignInFormValues) => void>();
    const user = userEvent.setup();

    await render(<SignInForm onSubmit={onSubmit} />);

    await user.type(screen.getByPlaceholderText('Username'), 'kalle');
    await user.type(screen.getByPlaceholderText('Password'), 'password');
    await user.press(screen.getByRole('button', { name: 'Sign in' }));

    await waitFor(() => {
  expect(onSubmit.mock.calls[0][0]).toEqual({
    username: 'kalle',
    password: 'password',
  });
});
  });
});
