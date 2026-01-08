import Feed from "@/components/Feed";
import RelatedPost from "@/components/RelatedPost";
import Sidebar from "@/components/Sidebar";
import Tags from "@/components/Tags";
import { GetServerSideProps } from "next";

export default function Home({
  universes,
  questionOfTheDay,
  questions,
  posts,
}: any) {
  return (
    <main className="flex-1 flex">
      <Sidebar />
      <Tags universes={universes} />
      <Feed posts={posts} questionOfTheDay={questionOfTheDay} />
      <RelatedPost  questions={questions}/>
    </main>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  const baseURL = process.env.NEXT_PUBLIC_VERCEL_URL
    ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}`
    : "http://localhost:3000";

  const universes = await fetch(`${baseURL}/api/tags`);
  const dataUniverses = await universes.json();

  const questionOfTheDay = await fetch(
    `${baseURL}/api/question-of-the-day`
  );
  const dataQuestionOfTheDay = await questionOfTheDay.json();

  const questions = await fetch(`${baseURL}/api/questions`);
  const dataQuestions = await questions.json();

  const posts = await fetch(`${baseURL}/api/posts`);
  const dataPosts = await posts.json();

  return {
    props: {
      universes: dataUniverses,
      questionOfTheDay: dataQuestionOfTheDay,
      questions: dataQuestions,
      posts: dataPosts,
    },
  };
};
