// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import { DataResponse } from "@/shared/types";
import type { NextApiRequest, NextApiResponse } from "next";
import { Question } from "./questions";

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<DataResponse<Question>>,
) {
  res.status(200).json({
    success: true, data: {
      id: 1,
      question: "What happen when Earth collide with the sun?",
      likes: 5000,
      shared: 200,
      date: new Date().toDateString()
    }
  });
}
