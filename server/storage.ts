import { type User, type UpsertUser, type Post, type InsertPost, type AIAgent, type InsertAIAgent } from "@shared/schema";
import { db } from "./db";
import { users, posts, follows, postLikes, analytics, shares, aiAgents } from "@shared/schema";
import { eq, desc, and, inArray } from "drizzle-orm";

export interface IStorage {
  // User methods - Replit Auth methods
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  // Legacy methods
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: any): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;

  // Post methods
  createPost(post: InsertPost): Promise<Post>;
  getPost(id: string): Promise<Post | undefined>;
  getUserPosts(userId: string): Promise<Post[]>;
  getFeedPosts(userId: string, limit?: number): Promise<Post[]>;
  deletePost(id: string): Promise<void>;
  updatePost(id: string, updates: Partial<Post>): Promise<Post | undefined>;

  // Follow methods
  follow(followerId: string, followingId: string): Promise<void>;
  unfollow(followerId: string, followingId: string): Promise<void>;
  isFollowing(followerId: string, followingId: string): Promise<boolean>;
  getFollowers(userId: string): Promise<User[]>;
  getFollowing(userId: string): Promise<User[]>;

  // Like methods
  likePost(postId: string, userId: string): Promise<void>;
  unlikePost(postId: string, userId: string): Promise<void>;
  hasUserLikedPost(postId: string, userId: string): Promise<boolean>;

  // Analytics methods
  recordAnalytic(userId: string, eventType: string, metadata?: any): Promise<void>;
  getUserAnalytics(userId: string, days?: number): Promise<any>;

  // Share methods
  recordShare(postId: string, userId: string, platform: string, shareUrl: string): Promise<void>;

  // AI Agent methods
  createAIAgent(agent: InsertAIAgent): Promise<AIAgent>;
  getUserAIAgents(userId: string): Promise<AIAgent[]>;
  deleteAIAgent(id: string): Promise<void>;
}

export class DrizzleStorage implements IStorage {
  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return db.query.users.findFirst({
      where: eq(users.id, id),
    });
  }

  // Replit Auth method for upserting users
  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return db.query.users.findFirst({
      where: eq(users.username, username),
    });
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return db.query.users.findFirst({
      where: eq(users.email, email),
    });
  }

  async createUser(user: any): Promise<User> {
    const [newUser] = await db.insert(users).values(user).returning();
    return newUser;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const [updated] = await db
      .update(users)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return updated;
  }

  // Post methods
  async createPost(post: InsertPost): Promise<Post> {
    const [newPost] = await db.insert(posts).values(post).returning();
    return newPost;
  }

  async getPost(id: string): Promise<Post | undefined> {
    return db.query.posts.findFirst({
      where: eq(posts.id, id),
    });
  }

  async getUserPosts(userId: string): Promise<Post[]> {
    return db.query.posts.findMany({
      where: eq(posts.userId, userId),
      orderBy: desc(posts.createdAt),
    });
  }

  async getFeedPosts(userId: string, limit = 20): Promise<Post[]> {
    // Get posts from users that the current user follows
    const following = await db.query.follows.findMany({
      where: eq(follows.followerId, userId),
    });

    const followingIds = following.map((f) => f.followingId);

    if (followingIds.length === 0) {
      // If not following anyone, return recent posts
      return db.query.posts.findMany({
        limit,
        orderBy: desc(posts.createdAt),
      });
    }

    return db.query.posts.findMany({
      where: inArray(posts.userId, followingIds),
      limit,
      orderBy: desc(posts.createdAt),
    });
  }

  async deletePost(id: string): Promise<void> {
    await db.delete(posts).where(eq(posts.id, id));
  }

  async updatePost(id: string, updates: Partial<Post>): Promise<Post | undefined> {
    const [updated] = await db
      .update(posts)
      .set(updates)
      .where(eq(posts.id, id))
      .returning();
    return updated;
  }

  // Follow methods
  async follow(followerId: string, followingId: string): Promise<void> {
    await db.insert(follows).values({ followerId, followingId });
  }

  async unfollow(followerId: string, followingId: string): Promise<void> {
    await db
      .delete(follows)
      .where(
        and(
          eq(follows.followerId, followerId),
          eq(follows.followingId, followingId),
        ),
      );
  }

  async isFollowing(followerId: string, followingId: string): Promise<boolean> {
    const result = await db.query.follows.findFirst({
      where: and(
        eq(follows.followerId, followerId),
        eq(follows.followingId, followingId),
      ),
    });
    return !!result;
  }

  async getFollowers(userId: string): Promise<User[]> {
    const followerRelations = await db.query.follows.findMany({
      where: eq(follows.followingId, userId),
    });

    const followerIds = followerRelations.map((f) => f.followerId);
    if (followerIds.length === 0) return [];

    return db.query.users.findMany({
      where: inArray(users.id, followerIds),
    });
  }

  async getFollowing(userId: string): Promise<User[]> {
    const followingRelations = await db.query.follows.findMany({
      where: eq(follows.followerId, userId),
    });

    const followingIds = followingRelations.map((f) => f.followingId);
    if (followingIds.length === 0) return [];

    return db.query.users.findMany({
      where: inArray(users.id, followingIds),
    });
  }

  // Like methods
  async likePost(postId: string, userId: string): Promise<void> {
    const existing = await db.query.postLikes.findFirst({
      where: and(eq(postLikes.postId, postId), eq(postLikes.userId, userId)),
    });

    if (!existing) {
      await db.insert(postLikes).values({ postId, userId });
      const post = await this.getPost(postId);
      if (post) {
        await db
          .update(posts)
          .set({ likes: (post.likes || 0) + 1 })
          .where(eq(posts.id, postId));
      }
    }
  }

  async unlikePost(postId: string, userId: string): Promise<void> {
    await db
      .delete(postLikes)
      .where(
        and(eq(postLikes.postId, postId), eq(postLikes.userId, userId)),
      );

    const post = await this.getPost(postId);
    if (post && (post.likes || 0) > 0) {
      await db
        .update(posts)
        .set({ likes: (post.likes || 0) - 1 })
        .where(eq(posts.id, postId));
    }
  }

  async hasUserLikedPost(postId: string, userId: string): Promise<boolean> {
    const like = await db.query.postLikes.findFirst({
      where: and(eq(postLikes.postId, postId), eq(postLikes.userId, userId)),
    });
    return !!like;
  }

  // Analytics methods
  async recordAnalytic(userId: string, eventType: string, metadata?: any): Promise<void> {
    await db.insert(analytics).values({
      userId,
      eventType,
      metadata,
    });
  }

  async getUserAnalytics(userId: string, days = 30): Promise<any> {
    const dateFrom = new Date();
    dateFrom.setDate(dateFrom.getDate() - days);

    return db.query.analytics.findMany({
      where: and(
        eq(analytics.userId, userId),
      ),
    });
  }

  // Share methods
  async recordShare(postId: string, userId: string, platform: string, shareUrl: string): Promise<void> {
    await db.insert(shares).values({
      postId,
      userId,
      platform,
      shareUrl,
    });

    const post = await this.getPost(postId);
    if (post) {
      await db
        .update(posts)
        .set({ shares: (post.shares || 0) + 1 })
        .where(eq(posts.id, postId));
    }
  }

  // AI Agent methods
  async createAIAgent(agent: InsertAIAgent): Promise<AIAgent> {
    const [newAgent] = await db.insert(aiAgents).values(agent).returning();
    return newAgent;
  }

  async getUserAIAgents(userId: string): Promise<AIAgent[]> {
    return db.query.aiAgents.findMany({
      where: eq(aiAgents.userId, userId),
    });
  }

  async deleteAIAgent(id: string): Promise<void> {
    await db.delete(aiAgents).where(eq(aiAgents.id, id));
  }
}

export const storage = new DrizzleStorage();
