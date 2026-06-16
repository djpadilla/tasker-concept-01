import { AppLogo } from "./AppLogo";
import { UserProfile } from "./UserProfile";

export function DashboardHeader() {
  return (
    <header id="dashboard-header" className="dashboard-header">
      <AppLogo />
      <UserProfile />
    </header>
  );
}
