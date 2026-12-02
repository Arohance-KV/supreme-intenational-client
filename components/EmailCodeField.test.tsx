import { useState } from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import EmailCodeField from './EmailCodeField';
import { apiFetch, ApiError } from '@/lib/api';

jest.mock('@/lib/api', () => ({ ...jest.requireActual('@/lib/api'), apiFetch: jest.fn() }));
const mockApi = apiFetch as jest.Mock;

function setup(mode: 'verify' | 'login') {
  const onVerifiedChange = jest.fn();
  const onCodeChange = jest.fn();
  let setEmail!: (e: string) => void;
  function Harness() {
    const [email, set] = useState('');
    setEmail = set;
    return (
      <EmailCodeField
        portal="customer"
        mode={mode}
        email={email}
        onEmailChange={set}
        onCodeChange={onCodeChange}
        onVerifiedChange={onVerifiedChange}
      />
    );
  }
  render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { mutations: { retry: false } } })}>
      <Harness />
    </QueryClientProvider>,
  );
  return { onVerifiedChange, onCodeChange, setEmail: (e: string) => act(() => setEmail(e)) };
}

const emailInput = () => screen.getByLabelText('Email') as HTMLInputElement;
const btn = (name: string | RegExp) => screen.getByRole('button', { name }) as HTMLButtonElement;

async function sendCode(email = ' jo@acme.com ') {
  fireEvent.change(emailInput(), { target: { value: email } });
  mockApi.mockResolvedValueOnce({ sent: true });
  fireEvent.click(btn('Send code'));
  return (await screen.findByLabelText('6-digit code')) as HTMLInputElement;
}

beforeEach(() => mockApi.mockReset());
afterEach(() => jest.useRealTimers());

test('sends a signup code for the trimmed email and starts the resend wait', async () => {
  setup('verify');
  expect(btn('Send code').disabled).toBe(true);

  await sendCode();

  expect(mockApi).toHaveBeenCalledWith('/auth/otp/request', {
    method: 'POST',
    body: { email: 'jo@acme.com', portal: 'customer', purpose: 'signup' },
  });
  expect(screen.getByText('Resend available in 30s')).toBeTruthy();
  expect(btn('Resend code').disabled).toBe(true);
});

test('resend unlocks after 30 seconds', async () => {
  jest.useFakeTimers();
  setup('verify');
  await sendCode();

  for (let i = 0; i < 29; i++) act(() => jest.advanceTimersByTime(1000));
  expect(btn('Resend code').disabled).toBe(true);
  act(() => jest.advanceTimersByTime(1000));
  expect(btn('Resend code').disabled).toBe(false);
});

test('keeps only digits, enables Verify at 6, and locks the email once verified', async () => {
  const { onVerifiedChange } = setup('verify');
  const code = await sendCode();

  fireEvent.change(code, { target: { value: '12a' } });
  expect(code.value).toBe('12');
  expect(btn('Verify').disabled).toBe(true);

  fireEvent.change(code, { target: { value: 'a1b2c3d4e5f6g7' } });
  expect(code.value).toBe('123456');

  mockApi.mockResolvedValueOnce({ verified: true });
  fireEvent.click(btn('Verify'));

  expect(await screen.findByText(/Email verified/)).toBeTruthy();
  expect(mockApi).toHaveBeenLastCalledWith('/auth/otp/verify', {
    method: 'POST',
    body: { email: 'jo@acme.com', portal: 'customer', code: '123456' },
  });
  expect(onVerifiedChange).toHaveBeenLastCalledWith(true);
  expect(emailInput().readOnly).toBe(true);
  expect(screen.queryByRole('button', { name: /code/ })).toBeNull();
});

test('a verified email that changes underneath tells the parent it is no longer verified', async () => {
  const { onVerifiedChange, setEmail } = setup('verify');
  const code = await sendCode();
  fireEvent.change(code, { target: { value: '123456' } });
  mockApi.mockResolvedValueOnce({ verified: true });
  fireEvent.click(btn('Verify'));
  await screen.findByText(/Email verified/);

  setEmail('other@acme.com');

  expect(onVerifiedChange).toHaveBeenLastCalledWith(false);
  expect(screen.queryByText(/Email verified/)).toBeNull();
});

test('editing the email after a send clears the code step', async () => {
  const { onCodeChange } = setup('verify');
  const code = await sendCode();
  fireEvent.change(code, { target: { value: '12' } });

  fireEvent.change(emailInput(), { target: { value: 'jo@acme.co' } });

  expect(screen.queryByLabelText('6-digit code')).toBeNull();
  expect(onCodeChange).toHaveBeenLastCalledWith('');
  expect(btn('Send code').disabled).toBe(false);
});

test('login mode asks for a login code and hands the digits to the parent', async () => {
  const { onCodeChange } = setup('login');
  const code = await sendCode();

  expect(mockApi).toHaveBeenCalledWith('/auth/otp/request', {
    method: 'POST',
    body: { email: 'jo@acme.com', portal: 'customer', purpose: 'login' },
  });
  fireEvent.change(code, { target: { value: '654321' } });
  expect(onCodeChange).toHaveBeenLastCalledWith('654321');
  expect(screen.queryByRole('button', { name: 'Verify' })).toBeNull();
});

test('shows the server error', async () => {
  setup('verify');
  fireEvent.change(emailInput(), { target: { value: 'jo@acme.com' } });
  mockApi.mockRejectedValueOnce(new ApiError('Email address already exists', 409));
  fireEvent.click(btn('Send code'));

  expect((await screen.findByRole('alert')).textContent).toBe('Email address already exists');
  expect(screen.queryByLabelText('6-digit code')).toBeNull();
});
