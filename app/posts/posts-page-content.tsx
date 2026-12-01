"use client";

import { useCallback, useMemo } from "react";
import { GridFour } from "@phosphor-icons/react";
import { useInfinitePosts } from "@/hooks/use-posts";
import { useDebouncedSearchParam } from "@/components/hooks/use-debounced-search-param";
import { useSearchParamState } from "@/components/hooks/use-search-param-state";
import { InfiniteGrid } from "@/components/ui/infinite-grid";
import { COLUMNS_2_3_4_5 } from "@/components/ui/grid-columns";
import { SearchInput } from "@/components/ui/search-input";
import { getPostAspectRatio, PostCard } from "@/components/posts/post-card";
import {
  DEFAULT_POST_ORDERING,
  PostSortSelect,
} from "@/components/posts/post-sort-select";
import type { Post } from "@/lib/api/types";

export function PostsPageContent() {
  const { value: search, debouncedValue: debouncedSearch, setValue: setSearch } =
    useDebouncedSearchParam("q");
  const { value: ordering, setValue: setOrdering } = useSearchParamState(
    "ordering",
    DEFAULT_POST_ORDERING
  );
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    refetch,
  } = useInfinitePosts(undefined, debouncedSearch, ordering);

  const posts = useMemo(
    () => data?.pages.flatMap((page) => page.results) ?? [],
    [data?.pages]
  );
  const trimmedSearch = debouncedSearch.trim();
  const isSearching = trimmedSearch.length > 0;
  const scrollKey = `/posts?q=${trimmedSearch}&ordering=${ordering}`;

  const getKey = useCallback((post: Post) => post.id, []);
  const renderItem = useCallback(
    (post: Post) => (
      <PostCard post={post} aspectRatio={getPostAspectRatio(post)} />
    ),
    []
  );
  const handleRetry = useCallback(() => {
    void refetch();
  }, [refetch]);
  const handleClearSearch = useCallback(() => {
    setSearch("");
  }, [setSearch]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-semibold text-foreground">Posts</h1>
      <p className="mt-1.5 max-w-2xl text-sm leading-6 text-muted-foreground">
        Archived single-image, carousel, and video posts captured from public
        Instagram profiles. Search by caption keywords or username, and sort by
        post date, archive date, or last update.
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="sm:max-w-sm sm:flex-1">
          <SearchInput
            value={search}
            onChange={setSearch}
            onClear={handleClearSearch}
            placeholder="Search captions or usernames..."
            aria-label="Search posts by caption or username"
          />
        </div>
        <PostSortSelect value={ordering} onChange={setOrdering} />
      </div>

      <div className="mt-8">
        <InfiniteGrid
          items={posts}
          getKey={getKey}
          renderItem={renderItem}
          hasNextPage={Boolean(hasNextPage)}
          isFetchingNextPage={isFetchingNextPage}
          fetchNextPage={fetchNextPage}
          isLoading={isLoading}
          isError={isError}
          onRetry={handleRetry}
          errorMessage="Couldn't load archived posts."
          emptyIcon={GridFour}
          emptyTitle={
            isSearching ? "No posts match your search" : "No posts archived yet"
          }
          emptyDescription={
            isSearching
              ? `No results for "${trimmedSearch}". Try a different caption or username.`
              : undefined
          }
          emptyAction={
            isSearching ? (
              <button
                type="button"
                onClick={handleClearSearch}
                className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-lg border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Clear search
              </button>
            ) : undefined
          }
          showSkeletonFooter={false}
          columns={COLUMNS_2_3_4_5}
          cardAspectRatio={1}
          getItemAspectRatio={getPostAspectRatio}
          scrollKey={scrollKey}
        />
      </div>
    </div>
  );
}
