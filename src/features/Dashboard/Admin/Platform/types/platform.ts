export interface PlatformUser {
  id: string;
  isPlatformAdmin: boolean;
  organizationId: string | undefined;
  organizations: {
    id: string;
    name: string;
    role: string;
  }[];
  name: string;
  role: string | undefined;
  initials: string;
  workspace: string;
  timezone: string;
}
