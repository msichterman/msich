// src/server/trpc/router/index.ts
import { router } from "../trpc";
import { newsletterRouter } from "./newsletter";
import { messageRouter } from "./message";

export const appRouter = router({
  newsletter: newsletterRouter,
  message: messageRouter,
});

// export type definition of API
export type AppRouter = typeof appRouter;
