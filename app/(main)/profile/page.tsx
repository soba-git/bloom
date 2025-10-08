import { UserProfile } from "@clerk/nextjs";

export default function ProfileSettingsPage() {
  return (
    <div className="max-w-3xl">
      <UserProfile />
    </div>
  );
}


