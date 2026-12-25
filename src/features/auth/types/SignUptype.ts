export interface RegisterPayload {
  company_name: string;
  name: string;
  phone: string;
  password: string;
  password_confirmation: string;
  student_count: "1-20" | "21-50" | "51-200" | "201+";
  terms: boolean;
}

export interface RegisterResponse {
  message?: string;
}
