import { currentUser } from "@clerk/nextjs/server";
import { Avatar } from "@/components/ui/avatar";

interface Params {
  params: { username: string };
}

export default async function ProfilePage({ params }: Params) {
  const { username } = params;
  const user = await currentUser();

  const fullName = user?.fullName ?? username;
  const imageUrl = user?.imageUrl ?? null;
  const email = user?.primaryEmailAddress?.emailAddress ?? "";
  const initials = fullName
    .split(" ")
    .map((p) => p[0])
    .join("");

  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-4">
        <Avatar src={imageUrl} alt={fullName} fallback={initials} size={80} />
        <div>
          <h1 className="text-2xl font-semibold">{fullName}</h1>
          {email && <p className="text-gray-600">{email}</p>}
          <p className="text-gray-500">@{username}</p>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <p className="text-sm text-gray-600">User ID: {user?.id}</p>
        <p className="text-sm text-gray-600">Last sign in: {user?.lastSignInAt?.toLocaleString?.() ?? "-"}</p>
      </div>
    </div>
  );
}


