import { fetcher } from "../lib/api";

export const userService = {
  async me() {
    return fetcher("/api/me");
  },
};
