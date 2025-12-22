import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../utils/axios";

export const useKeywordShoppingTrend = (
  startDate,
  endDate,
  timeUnit,
  category,
  keyword,
  device,
  gender,
  ages
) => {
  return useQuery({
    queryKey: ["keywordShoppingTrend"],
    queryFn: async () => {
      const res = await axiosInstance.post(
        "/v1/datalab/shopping/category/keyword/age",
        {
          startDate,
          endDate,
          timeUnit,
          category,
          keyword,
          device,
          gender,
          ages,
        }
      );
      return res.data.results;
    },
  });
};
