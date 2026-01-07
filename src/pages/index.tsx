import Feed from "@/components/Feed";
import RelatedPost from "@/components/RelatedPost";
import Sidebar from "@/components/Sidebar";
import Tags from "@/components/Tags";
import { GetServerSideProps } from "next";

export default function Home({ universes }: any) {
  return (
    <main className="flex-1 flex">
      <Sidebar />
      <Tags universes={universes} />
      <Feed />
      <RelatedPost />
    </main>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  const universes = await fetch("http://localhost:3000/api/tags");
  const data = await universes.json();

  return {
    props: {
      universes: data,
    },
  };
};
