export interface User {
  id: number;
  name: string;
  email: string;
  roleId: number;
  roleName?: string; // optional, can come from backend
}
