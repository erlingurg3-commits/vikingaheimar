import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
// import GroupsPageClient from "@/app/components/groups/GroupsPageClient";

// The Groups page is retired: everything (venue hire, prices, terms, enquiry)
// now lives on /groups/events. Nav and footer links to /groups land there.
export default function GroupsPage() {
  permanentRedirect("/groups/events");
}

// Previous page, kept for reference:
// export default function GroupsPage() {
//   return <GroupsPageClient />;
// }

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const previousMetadata: Metadata = {
  title: "Groups",
  description:
    "Plan tailored group and school experiences at Víkingaheimar with dedicated support.",
  alternates: {
    canonical: "/groups",
  },
  openGraph: {
    title: "Groups | Víkingaheimar",
    description:
      "Plan tailored group and school experiences at Víkingaheimar with dedicated support.",
    url: "/groups",
    images: [{ url: "/viking.jpg", width: 1200, height: 630, alt: "Group experiences at Víkingaheimar" }],
  },
};
