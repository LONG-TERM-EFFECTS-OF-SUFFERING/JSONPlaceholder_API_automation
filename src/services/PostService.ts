import type { APIResponse } from "@playwright/test";
import type { JsonPlaceholderClient } from "../clients/JsonPlaceholderClient";
import type { PostPayload } from "../types/post";

export class PostService {
  constructor(private readonly apiClient: JsonPlaceholderClient) {}

  async getPostById(postId: number): Promise<APIResponse> {
    return this.apiClient.get(`/posts/${postId}`);
  }

  async getPostsByUserId(userId: number): Promise<APIResponse> {
    return this.apiClient.get("/posts", { userId });
  }

  async createPost(payload: PostPayload): Promise<APIResponse> {
    return this.apiClient.post("/posts", payload);
  }

  async updatePost(postId: number, payload: PostPayload): Promise<APIResponse> {
    return this.apiClient.put(`/posts/${postId}`, payload);
  }
}
