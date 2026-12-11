export interface User {
  username: string;
  role: string;
  avatarUrl: string;
  isOnline?: boolean;
  skillsCount?: number;
  isLoggedIn?: boolean;
}
