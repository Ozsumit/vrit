import Journey from "@/components/Journey/Journey";
import Masters from "@/components/Masters/Masters";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <div className="py-20">
        <Journey />
        <div className="h-20" />
        <Masters />
      </div>
    </main>
  );
}
