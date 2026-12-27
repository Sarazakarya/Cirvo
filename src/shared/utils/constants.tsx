export const ROLES = {
  ADMIN: "ADMIN",
  USER: "USER",
} as const;

export const REGEX = {
  ONLY_NUMBERS: /^[0-9]+$/,
  USERNAME: /^[a-zA-Z0-9_]{3,16}$/,
} as const;

export const DEFAULTS = {
  LANGUAGE: "en",
  THEME: "light",
} as const;
