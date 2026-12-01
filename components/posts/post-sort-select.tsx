"use client";

import { ArrowsDownUp } from "@phosphor-icons/react";
import { SelectMenu } from "@/components/ui/select-menu";

export const DEFAULT_POST_ORDERING = "-post_created_at";

export const POST_SORT_OPTIONS = [
  { value: "-post_created_at", label: "Newest posted" },
  { value: "post_created_at", label: "Oldest posted" },
  { value: "-created_at", label: "Newest archived" },
  { value: "created_at", label: "Oldest archived" },
  { value: "-updated_at", label: "Recently updated" },
  { value: "updated_at", label: "Least recently updated" },
];

interface PostSortSelectProps {
  value: string;
  onChange: (value: string) => void;
}

export function PostSortSelect({ value, onChange }: PostSortSelectProps) {
  return (
    <SelectMenu
      value={value}
      onChange={onChange}
      options={POST_SORT_OPTIONS}
      icon={ArrowsDownUp}
      aria-label="Sort posts"
    />
  );
}
