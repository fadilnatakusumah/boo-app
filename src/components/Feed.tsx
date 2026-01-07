import { ChevronLeft, Ghost, Heart, Share, Star } from "lucide-react";
import Image from "next/image";
import Label from "./ui/Label";
import Card from "./ui/Card";
import { globalStyles } from "@/styles/globals";
import { Post } from "@/pages/api/posts";

function Feed({ questionOfTheDay, posts }: any) {
  console.log("🚀 ~ Feed ~ posts:", posts);
  console.log("🚀 ~ Feed ~ questionOfTheDay:", questionOfTheDay);
  return (
    <section
      className="px-4 pt-4 h-full grow max-h-[90vh] overflow-y-scroll"
      style={{ scrollbarWidth: "none" }}
    >
      <div className="flex items-center mb-6">
        <div className="shadow-light rounded-full p-1">
          <ChevronLeft />
        </div>
        <div className="flex-1 text-center">
          <Label className="bg-primary text-black ">#questions</Label>
        </div>
      </div>

      <div>
        <Card>
          <div>Question of the day</div>
          <div className="my-2 font-semibold text-xl flex justify-between">
            <span className="flex-1">{questionOfTheDay?.data?.question}</span>
            <span className="text-xs text-disabled">
              {questionOfTheDay?.data?.date}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex gap-4">
              <div className="flex items-center gap-1 text-disabled">
                <span>
                  <Heart />
                </span>
                <span>{questionOfTheDay?.data?.likes || 0}</span>
              </div>
              <div className="flex items-center gap-1 text-disabled">
                <span>
                  <Ghost />
                </span>
                <span>{questionOfTheDay?.data?.shared || 0}</span>
              </div>
              <div className="flex items-center gap-1 text-disabled">
                <span>
                  <Share />
                </span>
              </div>
            </div>
            <div className="text-sm text-disabled">Comment</div>
          </div>
        </Card>

        <Card className="p-8">
          <div className="gap-3 text-3xl">Question Community</div>
          <div className="my-4">
            The Questions community, chat, and discussion
          </div>

          <div className="rounded-3xl w-fit text-black bg-[#4EDCD8] py-2 px-7 ">
            Join Now
          </div>
        </Card>
      </div>
      <div>
        <div className="flex justify-center gap-2 w-full mb-5">
          <Label className="bg-primary text-black">best</Label>
          <Label>new</Label>
        </div>

        {/* Feed */}
        <div>
          {posts?.data?.map((post: Post, idx: number) => (
            <Card key={idx}>
              <div className="flex items-center gap-3">
                <Image
                  src={`https://robohash.org/${idx + 1}`}
                  alt="Vercel Logo"
                  width={24}
                  height={24}
                />
                <div className="w-full">
                  <div className="flex items-center justify-between">
                    <span className="flex-1">{post.name}</span>
                    <span className="text-disabled text-xs">{post.date}</span>
                  </div>
                  <div className="flex gap-2">
                    {post.tags.map((_, idx) => (
                      <Label key={idx}>{`Label ${idx + 1}`}</Label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="my-4">{post.post}</div>
              <div className="flex justify-between items-center">
                <div className="flex gap-4">
                  <div className="flex items-center gap-1 text-disabled">
                    <span>
                      <Heart />
                    </span>
                    <span>{post.likes}</span>
                  </div>
                  <div className="flex items-center gap-1 text-disabled">
                    <span>
                      <Ghost />
                    </span>
                    <span>{post.shared}</span>
                  </div>
                  <div className="flex items-center gap-1 text-disabled">
                    <span>
                      <Share />
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-disabled">
                    <span>
                      <Star />
                    </span>
                  </div>
                </div>
                <div className="text-disabled text-sm">Reply</div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Feed;
