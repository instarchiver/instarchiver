import { useInfiniteQuery, useQuery, useQueryClient } from "@tanstack/react-query";
import { getPost, getPosts, getSimilarPosts } from "@/lib/api/posts";
import type { Post } from "@/lib/api/types";
import { findCachedItem } from "@/lib/cached-item";
import { queryKeys } from "@/lib/query-keys";

const INFINITE_LIST_STALE_TIME = 5 * 60_000;
const INFINITE_LIST_GC_TIME = 15 * 60_000;
const RECENT_HOME_LIMIT = 20;

export function useInfinitePosts(
  userUuid?: string,
  search?: string,
  ordering?: string
) {
  return useInfiniteQuery({
    queryKey: queryKeys.posts.list(userUuid, search, ordering),
    queryFn: ({ pageParam }) =>
      getPosts(pageParam, userUuid, search, undefined, ordering),
    initialPageParam: null as string | null,
    getNextPageParam: (lastPage) => lastPage.next,
    staleTime: INFINITE_LIST_STALE_TIME,
    gcTime: INFINITE_LIST_GC_TIME,
    refetchOnWindowFocus: false,
  });
}

export function useRecentPosts() {
  return useQuery({
    queryKey: queryKeys.posts.recent(),
    queryFn: () => getPosts(undefined, undefined, undefined, RECENT_HOME_LIMIT),
  });
}

export function usePost(id: string) {
  const queryClient = useQueryClient();

  return useQuery({
    queryKey: queryKeys.posts.detail(id),
    queryFn: () => getPost(id),
    placeholderData: () =>
      findCachedItem<Post>(queryClient, "posts", (p) => p.id === id),
  });
}

export function useSimilarPosts(postId: string) {
  return useInfiniteQuery({
    queryKey: queryKeys.posts.similar(postId),
    queryFn: ({ pageParam }) => getSimilarPosts(postId, pageParam),
    initialPageParam: null as string | null,
    getNextPageParam: (lastPage) => lastPage.next,
    staleTime: INFINITE_LIST_STALE_TIME,
    gcTime: INFINITE_LIST_GC_TIME,
    refetchOnWindowFocus: false,
  });
}
