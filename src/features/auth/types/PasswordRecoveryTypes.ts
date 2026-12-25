export interface ForgotPasswordPayload {
  phone: string;
  country?: string;
}

export interface ForgotPasswordResponse {
  message?: string;
}

export interface ResetPasswordPayload {
  phone: string;
  code: string;
  password: string;
  password_confirmation: string;
  country?: string;
}

export interface ResetPasswordResponse {
  message?: string;
}
