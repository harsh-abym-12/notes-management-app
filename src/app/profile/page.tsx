import { PageHeading } from "@/components/page-heading";
import { ProfileDetails } from "@/components/profile-details";

export default function ProfilePage() {
  return (
    <div className="space-y-8">
      <PageHeading
        title="Your profile"
        description="Your demo account details and sign-out controls."
      />
      <ProfileDetails />
    </div>
  );
}
