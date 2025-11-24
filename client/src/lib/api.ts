import { useMutation, useQuery } from "@tanstack/react-query";
import { queryClient } from "./queryClient";

// Auth hooks
export function useAuthMe() {
  return useQuery({
    queryKey: ["auth", "me"],
    queryFn: async () => {
      const res = await fetch("/api/auth/me");
      if (!res.ok) throw new Error("Not authenticated");
      return res.json();
    },
    retry: false,
  });
}

export function useLogout() {
  return useMutation({
    mutationFn: async () => {
      await fetch("/api/auth/logout", { method: "POST" });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["auth"] });
      queryClient.clear();
    },
  });
}

// Post hooks
export function useUserPosts(userId: string) {
  return useQuery({
    queryKey: ["posts", "user", userId],
    queryFn: async () => {
      const res = await fetch(`/api/users/${userId}/posts`);
      if (!res.ok) throw new Error("Failed to fetch posts");
      return res.json();
    },
    enabled: !!userId,
  });
}

export function useFeed() {
  return useQuery({
    queryKey: ["posts", "feed"],
    queryFn: async () => {
      const res = await fetch("/api/feed");
      if (!res.ok) throw new Error("Failed to fetch feed");
      return res.json();
    },
  });
}

export function useCreatePost() {
  return useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create post");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
}

export function useDeletePost() {
  return useMutation({
    mutationFn: async (postId: string) => {
      const res = await fetch(`/api/posts/${postId}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete post");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
}

// Like hooks
export function useLikePost() {
  return useMutation({
    mutationFn: async (postId: string) => {
      const res = await fetch(`/api/posts/${postId}/like`, { method: "POST" });
      if (!res.ok) throw new Error("Failed to like post");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
}

export function useUnlikePost() {
  return useMutation({
    mutationFn: async (postId: string) => {
      const res = await fetch(`/api/posts/${postId}/like`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to unlike post");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
}

export function usePostLikeStatus(postId: string) {
  return useQuery({
    queryKey: ["posts", postId, "liked"],
    queryFn: async () => {
      const res = await fetch(`/api/posts/${postId}/likes`);
      if (!res.ok) throw new Error("Failed to check like status");
      return res.json();
    },
  });
}

// Follow hooks
export function useFollowUser() {
  return useMutation({
    mutationFn: async (userId: string) => {
      const res = await fetch(`/api/users/${userId}/follow`, { method: "POST" });
      if (!res.ok) throw new Error("Failed to follow user");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
}

export function useUnfollowUser() {
  return useMutation({
    mutationFn: async (userId: string) => {
      const res = await fetch(`/api/users/${userId}/follow`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to unfollow user");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
}

export function useUserFollowers(userId: string) {
  return useQuery({
    queryKey: ["users", userId, "followers"],
    queryFn: async () => {
      const res = await fetch(`/api/users/${userId}/followers`);
      if (!res.ok) throw new Error("Failed to fetch followers");
      return res.json();
    },
    enabled: !!userId,
  });
}

// Share hooks
export function useSharePost() {
  return useMutation({
    mutationFn: async (data: { postId: string; platform: string; shareUrl: string }) => {
      const res = await fetch(`/api/posts/${data.postId}/share`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ platform: data.platform, shareUrl: data.shareUrl }),
      });
      if (!res.ok) throw new Error("Failed to share post");
      return res.json();
    },
  });
}

// Analytics hooks
export function useRecordAnalytic() {
  return useMutation({
    mutationFn: async (data: { eventType: string; metadata?: any }) => {
      const res = await fetch("/api/analytics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to record analytic");
      return res.json();
    },
  });
}

export function useUserAnalytics(days: number = 30) {
  return useQuery({
    queryKey: ["analytics", days],
    queryFn: async () => {
      const res = await fetch(`/api/analytics?days=${days}`);
      if (!res.ok) throw new Error("Failed to fetch analytics");
      return res.json();
    },
  });
}

// AI Agent hooks
export function useCreateAIAgent() {
  return useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch("/api/ai-agents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create AI agent");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ai-agents"] });
    },
  });
}

export function useUserAIAgents() {
  return useQuery({
    queryKey: ["ai-agents"],
    queryFn: async () => {
      const res = await fetch("/api/ai-agents");
      if (!res.ok) throw new Error("Failed to fetch AI agents");
      return res.json();
    },
  });
}
