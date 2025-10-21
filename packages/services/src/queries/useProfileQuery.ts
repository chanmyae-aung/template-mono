import { useQuery, UseQueryResult } from "@tanstack/react-query";

export const useProfileQuery = (): UseQueryResult => {
  return useQuery({
    queryKey: ["admin-profile"],
    // queryFn: () => fetcher("/admins/profile"),
  });
};
