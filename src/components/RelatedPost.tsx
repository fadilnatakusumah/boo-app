import { Heart, Ghost, Share } from "lucide-react";
import Card from "./ui/Card";
import { Question } from "@/pages/api/questions";

function RelatedPost({ questions }: any) {
  return (
    <section
      className="px-2 pt-6 h-full w-113 max-h-[90vh] overflow-y-scroll hidden 2xl:block"
      style={{ scrollbarWidth: "none" }}
    >
      <div className="font-medium text-2xl mb-2">Related Posts</div>

      {questions?.data.map((question: Question, idx: number) => (
        <Card key={idx}>
          <div>Question of the day</div>
          <div className="my-2 font-semibold text-xl flex justify-between">
            <span className="flex-1">{question?.question}</span>
            <span className="text-xs text-disabled">{question?.date}</span>
          </div>

          <div className="flex gap-4">
            <div className="flex items-center gap-1 text-disabled">
              <span>
                <Heart />
              </span>
              <span>{question?.likes || 0}</span>
            </div>
            <div className="flex items-center gap-1 text-disabled">
              <span>
                <Ghost />
              </span>
              <span>{question?.shared || 0}</span>
            </div>
            <div className="flex items-center gap-1 text-disabled">
              <span>
                <Share />
              </span>
            </div>
          </div>
        </Card>
      ))}
    </section>
  );
}

export default RelatedPost;
