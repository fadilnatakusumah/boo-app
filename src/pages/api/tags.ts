// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import { DataResponse } from "@/shared/types";
import type { NextApiRequest, NextApiResponse } from "next";

export type Tag = {
  id: number;
  name: string;
  amount: number;
}
const tags = Array.from({ length: 100 }, (_, idx) => ({
  id: idx + 1,
  name: `Tags ${idx + 1}`,
  amount: idx + 1,
}));


export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<DataResponse<Tag[]>>,
) {
  res.status(200).json({ success: true, data: tags });
}
