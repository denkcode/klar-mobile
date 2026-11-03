export interface User {
  _id: string;
  email: string;
  updatedAt: string;
  createdAt: string;
  name: string;
}

export interface Register {
  name?: string;
  email: string;
  password: string;
}

export type AuthResponse = {
  user: User;
  accessToken: string;
  refreshToken: string;
};

export type RefreshResponse = {
  message: string;
  accessToken: string;
  refreshToken: string;
};

export type RefreshRequest = {
  refreshToken: string;
};

export type LoginCredentials = {
  password: string;
  email: string;
};

export type ResetPassword = {
  token: string;
  password: string;
};
