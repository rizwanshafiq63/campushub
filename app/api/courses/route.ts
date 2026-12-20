import { z } from "zod";
import courses from "../../../courses.json";

const query = z.object({
  limit: z.string().regex(/^[1-9][0-9]*$/)
    .transform(Number).pipe(z.number().int().max(courses.length))
    .optional(),
}).strict();

export function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const result = query.safeParse(Object.fromEntries(params));
  if (!result.success || params.getAll("limit").length > 1) {
    return Response.json({ error: "Expected one limit from 1 to 6" },
      { status: 400 });
  }
  return Response.json(courses.slice(0, result.data.limit ?? courses.length));
}
