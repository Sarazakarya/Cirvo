export interface AuthMembership {
  id?: string | number;
  org_id?: string | number;
  role?: "admin" | "mentor" | "student" | string;
  status?: string;
}

export interface AuthUser {
  id: string | number;
  name: string;
  email?: string | null;
  phone?: string | null;
  avatar?: string | null;
  memberships?: AuthMembership[];
}

export interface LoginPayload {
  phone: string;
  password: string;
}

export type LoginResponse = {
  data?: {
    id: string;
    name: string;
    phone: string;
    email: string;
    memberships: { role: "admin" | "mentor" | "student" }[];
  };
  message?: string;
};

export type MeResponse = {
  data: {
    id: string;
    name: string;
    phone: string;
    email: string | null;
    memberships: { role: "admin" | "mentor" | "student" }[];
  };
};
