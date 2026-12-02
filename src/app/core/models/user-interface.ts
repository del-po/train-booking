// მომხმარებლის მონაცემები (GET /api/users/me)
export interface UserDetails {
  phoneNumber: string | null;
  address: string | null;
  dob: string | null;
  pictureUrl: string | null;
}

export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  details: UserDetails;
}

export interface UserResponse {
  data: User;
}

// რას ვაგზავნით PUT /api/users-ზე
export interface UpdateUserBody {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string | null;
  address: string | null;
  pictureUrl: string | null;
  dateOfBirth: string | null;
}

// პაროლის შეცვლა (PUT /api/users/change-password)
export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}
