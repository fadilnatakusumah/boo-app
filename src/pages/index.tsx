import Feed from "@/components/Feed";
import RelatedPost from "@/components/RelatedPost";
import Sidebar from "@/components/Sidebar";
import Tags from "@/components/Tags";

export default function Home() {
  return (
    <main className="flex-1 flex">
      <Sidebar />
      <Tags />
      <Feed />
      <RelatedPost />
    </main>
  );
}
