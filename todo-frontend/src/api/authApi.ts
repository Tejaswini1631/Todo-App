
const API_URL = `${import.meta.env.VITE_API_URL}/users`;

export type LoginInput = {
  email: string;
  password: string;
};

export type RegisterInput = {
  name: string;
  email: string;
  password: string;
};

export type LoginResponse = {
  access_token: string;
};

// LOGIN API
export async function loginUser(
  credentials: LoginInput,
): Promise<LoginResponse> {
  const response = await fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(credentials),
  });

  if (!response.ok) {
    throw new Error('Login failed. Check your email and password.');
  }

  return response.json();
}

// REGISTER API
export async function registerUser(
  userData: RegisterInput,
) {
  const response = await fetch(`${API_URL}/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);

    throw new Error(
      Array.isArray(errorData?.message)
        ? errorData.message.join(', ')
        : errorData?.message || 'Registration failed.',
    );
  }

  return response.json();
}
