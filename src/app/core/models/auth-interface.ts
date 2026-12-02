// რეგისტრაციისას გასაგზავნი მონაცემები (POST /api/auth/register)
export interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

// რეგისტრაციის / პაროლის აღდგენის პასუხი (ტექსტური შეტყობინება)
export interface MessageResponse {
  data: string;
}

// ლოგინის მონაცემები (POST /api/auth/login)
export interface LoginRequest {
  email: string;
  password: string;
}

// ტოკენები
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

// ლოგინის და ელ. ფოსტის დადასტურების პასუხი
export interface AuthTokensResponse {
  data: AuthTokens;
}

// ელ. ფოსტის დადასტურება (PUT /api/auth/verify-email)
export interface VerifyEmailRequest {
  email: string;
  code: string;
}

// ახალი პაროლის დაყენება (PUT /api/auth/reset-password)
export interface ResetPasswordRequest {
  token: string;
  password: string;
}
