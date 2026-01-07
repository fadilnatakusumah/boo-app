// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import { DataResponse } from "@/shared/types";
import { faker } from '@faker-js/faker';
import type { NextApiRequest, NextApiResponse } from "next";

export type Post = {
  id: number;
  name: string;
  post: string;
  likes: number;
  shared: number;
  date: string;
  tags: string[];
}

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<DataResponse<Post[]>>,
) {

  res.status(200).json({
    success: true,
    data: [...Array(100)].map((_, idx) => (
      {
        id: idx + 1,
        name: faker.person.fullName(),
        tags: ["tag1", "tag2", "tag3"],
        post: "Question of the Day",
        likes: 5000,
        shared: 200,
        date: new Date().toDateString()
      })
    )
  });
}
