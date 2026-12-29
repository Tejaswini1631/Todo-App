
import { useState } from 'react';

import {
  loginUser,
  registerUser,
} from '../api/authApi';

type LoginProps = {
  onLoginSuccess: (token: string) => void;
};

function Login({ onLoginSuccess }: LoginProps) {
  const [isRegister, setIsRegister] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setError('');
    setMessage('');
    setLoading(true);

    try {
      if (isRegister) {
        await registerUser({
          name,
          email,
          password,
        });

        setMessage('Registration successful! Please login.');

        setIsRegister(false);
        setName('');
        setPassword('');
      } else {
        const result = await loginUser({
          email,
          password,
        });

        onLoginSuccess(result.access_token);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Something went wrong.',
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-container">
      <form onSubmit={handleSubmit}>
        <h2>
          {isRegister ? 'Create Account' : 'Login to Todo App'}
        </h2>

        {isRegister && (
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={100}
            required
          />
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password (minimum 8 characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={8}
          required
        />

        <button type="submit" disabled={loading}>
          {loading
            ? 'Please wait...'
            : isRegister
              ? 'Register'
              : 'Login'}
        </button>

        {error && <p style={{ color: 'red' }}>{error}</p>}

        {message && <p style={{ color: 'green' }}>{message}</p>}

        <p>
          {isRegister
            ? 'Already have an account?'
            : "Don't have an account?"}

          <button
            type="button"
            onClick={() => {
              setIsRegister(!isRegister);
              setError('');
              setMessage('');
            }}
          >
            {isRegister ? 'Login' : 'Register'}
          </button>
        </p>
      </form>
    </div>
  );
}

export default Login;
