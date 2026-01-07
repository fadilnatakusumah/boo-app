// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import { DataResponse } from "@/shared/types";
import type { NextApiRequest, NextApiResponse } from "next";

export type Question = {
  id: number;
  question: string;
  likes: number;
  shared: number;
  date: string;
}

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<DataResponse<Question[]>>,
) {
  const { type } = req.query;

  if (type === "related") {
    res.status(200).json({
      success: true,
      data: [...Array(10)].map((_, idx) => (
        {
          id: idx + 1,
          question: "Question of the Day",
          likes: 5000,
          shared: 200,
          date: new Date().toDateString()
        })
      )
    });
  }

  res.status(200).json({
    success: true,
    data: [...Array(10)].map((_, idx) => (
      {
        id: idx + 1,
        question: "Question of the Day",
        likes: 5000,
        shared: 200,
        date: new Date().toDateString()
      })
    )
  });
}
