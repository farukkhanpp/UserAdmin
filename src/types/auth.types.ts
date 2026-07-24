export interface RegisterPayload {
  first_name: string;
  last_name: string;
  email: string;
  address: string;
  password: string;
  confirm_password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface VerifyOtpPayload {
  userId: string;
  otp: string;
}

export interface ResetLinkPayload {
  email: string;
}

export interface ResetPasswordPayload {
  password: string;
  confirm_password: string;
}

export interface AuthUser {
  _id: string;
  first_name?: string;
  last_name?: string;
  email: string;
  address?: string;
  role?: "user" | "admin" | "doctor";
}

export interface AuthResponse {
  message?: string;
  accessToken?: string;
  refreshToken?: string;
  userId?: string;
  user?: AuthUser;
  data?: {
    accessToken?: string;
    refreshToken?: string;
    user?: AuthUser;
  };
}
