import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import SignupPage from './signup/page';
import LoginPage from './login/page';
import { apiFetch, ApiError } from '@/lib/api';

jest.mock('@/lib/api', () => ({ ...jest.requireActual('@/lib/api'), apiFetch: jest.fn() }));
// Real mutations against the mocked API; the post-login redirect/cart merge are out of scope here.
jest.mock('@/lib/userAuth', () => {
  const { apiFetch } = jest.requireMock('@/lib/api');
  const rq = jest.requireActual('@tanstack/react-query');
  const hook = (path: string) => () =>
    rq.useMutation({ mutationFn: (body: unknown) => apiFetch(path, { method: 'POST', body }) });
  return { useSignup: hook('/auth/signup'), useLogin: hook('/auth/login') };
});
jest.mock('next/link', () => ({ __esModule: true, default: ({ children }: { children: React.ReactNode }) => <>{children}</> }));
jest.mock('@/components/DcWordmark', () => () => null);

const mockApi = apiFetch as jest.Mock;
const btn = (name: string) => screen.getByRole('button', { name }) as HTMLButtonElement;

function renderPage(Page: () => React.ReactElement) {
  render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { mutations: { retry: false } } })}>
      <Page />
    </QueryClientProvider>,
  );
}

async function verifyEmail() {
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'jo@acme.com' } });
  mockApi.mockResolvedValueOnce({ sent: true });
  fireEvent.click(btn('Send code'));
  fireEvent.change(await screen.findByLabelText('6-digit code'), { target: { value: '123456' } });
  mockApi.mockResolvedValueOnce({ verified: true });
  fireEvent.click(btn('Verify'));
  await screen.findByText(/Email verified/);
}

function fillSignup() {
  for (const [field, value] of [['First name', 'Jo'], ['Last name', 'Lee'], ['Password', 'Secret123!']]) {
    fireEvent.change(screen.getByLabelText(field), { target: { value } });
  }
}

beforeEach(() => mockApi.mockReset());

test('signup stays locked until the email is verified, then posts the form', async () => {
  renderPage(SignupPage);
  fillSignup();
  expect(btn('Create account').disabled).toBe(true);

  await verifyEmail();
  expect(btn('Create account').disabled).toBe(false);

  mockApi.mockReturnValueOnce(new Promise(() => {}));
  fireEvent.click(btn('Create account'));
  await waitFor(() => expect(mockApi).toHaveBeenLastCalledWith('/auth/signup', {
    method: 'POST',
    body: { firstName: 'Jo', lastName: 'Lee', email: 'jo@acme.com', password: 'Secret123!' },
  }));
});

test('an expired verification on submit resets the email step with a friendly message', async () => {
  renderPage(SignupPage);
  fillSignup();
  await verifyEmail();

  mockApi.mockRejectedValueOnce(new ApiError('EMAIL_NOT_VERIFIED', 400));
  fireEvent.click(btn('Create account'));

  expect(await screen.findByText('Your email verification expired. Please verify your email again.')).toBeTruthy();
  expect(screen.queryByText(/Email verified/)).toBeNull();
  expect(btn('Send code').disabled).toBe(false);
  expect(btn('Create account').disabled).toBe(true);
});

test('login by code sends email + code (no password) once 6 digits are typed', async () => {
  renderPage(LoginPage);
  fireEvent.click(btn('Email me a code'));
  expect(screen.queryByLabelText('Password')).toBeNull();

  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'jo@acme.com' } });
  mockApi.mockResolvedValueOnce({ sent: true });
  fireEvent.click(btn('Send code'));
  const code = await screen.findByLabelText('6-digit code');

  fireEvent.change(code, { target: { value: '12345' } });
  expect(btn('Sign in').disabled).toBe(true);
  fireEvent.change(code, { target: { value: '123456' } });

  mockApi.mockReturnValueOnce(new Promise(() => {}));
  fireEvent.click(btn('Sign in'));
  await waitFor(() => expect(mockApi).toHaveBeenLastCalledWith('/auth/login', {
    method: 'POST',
    body: { email: 'jo@acme.com', code: '123456' },
  }));
});
