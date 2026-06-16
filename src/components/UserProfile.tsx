import { CircleUser } from "lucide-react";

import { currentUser } from "@/data/user";

export function UserProfile() {
  return (
    <div id="dashboard-user-profile" className="user-profile">
      <div className="user-profile-text">
        <span className="user-profile-name">{currentUser.name}</span>
        <span className="user-profile-role">{currentUser.role}</span>
      </div>
      <CircleUser
        id="dashboard-user-avatar"
        className="user-profile-avatar"
        aria-hidden="true"
      />
    </div>
  );
}
