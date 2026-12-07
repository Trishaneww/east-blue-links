import { requireCurrentFriend } from "@/lib/current-friend";

export default async function HomePage() {
  const friend = await requireCurrentFriend();

  return (
    <h1 className="text-headline leading-tight text-ink lg:mt-12 lg:text-display">
      Hi {friend.name}. <span className="text-headline-grey">The calendar sets sail soon.</span>
    </h1>
  );
}
