import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import React from "react";
import { headersObjeData } from "../helpers/headersObj";

export default function usePosts(queryKey, isEnabled, endPoint) {
  const { data, isLoading, isFetching, isFetched, isError } = useQuery({
    queryFn: getAllPosts,
    queryKey: [...queryKey],
    enabled: isEnabled,
  });

  async function getAllPosts() {
    try {
      const { data } = await axios.get(
        `https://route-posts.routemisr.com/${endPoint}`,
        headersObjeData,
      );
      console.log(data);
      return data;
    } catch (err) {
      console.log(err, "Form getAllPosts Hook");
      return err;
    }
  }

  return { data, isLoading, isFetching, isFetched, isError };
}
