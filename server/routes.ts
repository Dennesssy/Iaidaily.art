import type { Express, Request } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertPostSchema, insertAIAgentSchema } from "@shared/schema";
import bcrypt from "bcrypt";

declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth Routes
  app.post("/api/auth/signup", async (req, res) => {
    try {
      const { username, email, password, displayName } = req.body;

      if (!username || !email || !password) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      const existing = await storage.getUserByUsername(username);
      if (existing) {
        return res.status(409).json({ error: "Username already taken" });
      }

      const existingEmail = await storage.getUserByEmail(email);
      if (existingEmail) {
        return res.status(409).json({ error: "Email already registered" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await storage.createUser({
        username,
        email,
        password: hashedPassword,
        displayName: displayName || username,
      });

      (req as any).session.userId = user.id;
      res.json({ user: { id: user.id, username: user.username, email: user.email } });
    } catch (error) {
      res.status(500).json({ error: "Signup failed" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({ error: "Missing username or password" });
      }

      const user = await storage.getUserByUsername(username);
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      (req as any).session.userId = user.id;
      res.json({ user: { id: user.id, username: user.username, email: user.email } });
    } catch (error) {
      res.status(500).json({ error: "Login failed" });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy(() => {
      res.json({ success: true });
    });
  });

  app.get("/api/auth/me", async (req, res) => {
    if (!(req as any).session.userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const user = await storage.getUser((req as any).session.userId);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json({ user: { id: user.id, username: user.username, email: user.email, displayName: user.displayName, avatar: user.avatar, accountType: user.accountType } });
  });

  // User Routes
  app.get("/api/users/:id", async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      const posts = await storage.getUserPosts(user.id);
      const followers = await storage.getFollowers(user.id);
      const following = await storage.getFollowing(user.id);

      res.json({
        user: {
          id: user.id,
          username: user.username,
          displayName: user.displayName,
          avatar: user.avatar,
          bio: user.bio,
          accountType: user.accountType,
          isVerified: user.isVerified,
        },
        stats: {
          posts: posts.length,
          followers: followers.length,
          following: following.length,
        },
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch user" });
    }
  });

  app.patch("/api/users/:id", async (req, res) => {
    if (!(req as any).session.userId || (req as any).session.userId !== req.params.id) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    try {
      const { displayName, avatar, bio, accountType } = req.body;
      const updated = await storage.updateUser(req.params.id, {
        displayName,
        avatar,
        bio,
        accountType,
      });

      res.json({ user: updated });
    } catch (error) {
      res.status(500).json({ error: "Failed to update user" });
    }
  });

  // Post Routes
  app.post("/api/posts", async (req, res) => {
    if (!(req as any).session.userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    try {
      const { caption, imageUrl, imageModel, isVideo, videoUrl, scheduledFor } = req.body;

      if (!imageUrl && !videoUrl) {
        return res.status(400).json({ error: "Image or video URL required" });
      }

      const post = await storage.createPost({
        userId: (req as any).session.userId,
        caption,
        imageUrl: imageUrl || "",
        imageModel,
        isVideo: !!videoUrl,
        videoUrl,
        isScheduled: !!scheduledFor,
        scheduledFor: scheduledFor ? new Date(scheduledFor) : null,
      });

      res.status(201).json({ post });
    } catch (error) {
      res.status(500).json({ error: "Failed to create post" });
    }
  });

  app.get("/api/posts/:id", async (req, res) => {
    try {
      const post = await storage.getPost(req.params.id);
      if (!post) {
        return res.status(404).json({ error: "Post not found" });
      }

      const user = await storage.getUser(post.userId);
      res.json({ post, user });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch post" });
    }
  });

  app.get("/api/users/:id/posts", async (req, res) => {
    try {
      const posts = await storage.getUserPosts(req.params.id);
      res.json({ posts });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch posts" });
    }
  });

  app.get("/api/feed", async (req, res) => {
    if (!(req as any).session.userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    try {
      const limit = parseInt(req.query.limit as string) || 20;
      const posts = await storage.getFeedPosts((req as any).session.userId, limit);
      res.json({ posts });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch feed" });
    }
  });

  app.delete("/api/posts/:id", async (req, res) => {
    if (!(req as any).session.userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    try {
      const post = await storage.getPost(req.params.id);
      if (!post) {
        return res.status(404).json({ error: "Post not found" });
      }

      if (post.userId !== (req as any).session.userId) {
        return res.status(403).json({ error: "Unauthorized" });
      }

      await storage.deletePost(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete post" });
    }
  });

  // Like Routes
  app.post("/api/posts/:id/like", async (req, res) => {
    if (!(req as any).session.userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    try {
      await storage.likePost(req.params.id, (req as any).session.userId);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to like post" });
    }
  });

  app.delete("/api/posts/:id/like", async (req, res) => {
    if (!(req as any).session.userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    try {
      await storage.unlikePost(req.params.id, (req as any).session.userId);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to unlike post" });
    }
  });

  app.get("/api/posts/:id/likes", async (req, res) => {
    try {
      const liked = (req as any).session.userId
        ? await storage.hasUserLikedPost(req.params.id, (req as any).session.userId)
        : false;

      res.json({ liked });
    } catch (error) {
      res.status(500).json({ error: "Failed to check like status" });
    }
  });

  // Follow Routes
  app.post("/api/users/:id/follow", async (req, res) => {
    if (!(req as any).session.userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    if ((req as any).session.userId === req.params.id) {
      return res.status(400).json({ error: "Cannot follow yourself" });
    }

    try {
      await storage.follow((req as any).session.userId, req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to follow user" });
    }
  });

  app.delete("/api/users/:id/follow", async (req, res) => {
    if (!(req as any).session.userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    try {
      await storage.unfollow((req as any).session.userId, req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to unfollow user" });
    }
  });

  app.get("/api/users/:id/followers", async (req, res) => {
    try {
      const followers = await storage.getFollowers(req.params.id);
      res.json({ followers });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch followers" });
    }
  });

  // Share Routes
  app.post("/api/posts/:id/share", async (req, res) => {
    if (!(req as any).session.userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    try {
      const { platform, shareUrl } = req.body;
      await storage.recordShare(req.params.id, (req as any).session.userId, platform, shareUrl);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to record share" });
    }
  });

  // Analytics Routes
  app.post("/api/analytics", async (req, res) => {
    if (!(req as any).session.userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    try {
      const { eventType, metadata } = req.body;
      await storage.recordAnalytic((req as any).session.userId, eventType, metadata);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to record analytic" });
    }
  });

  app.get("/api/analytics", async (req, res) => {
    if (!(req as any).session.userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    try {
      const days = parseInt(req.query.days as string) || 30;
      const analytics = await storage.getUserAnalytics((req as any).session.userId, days);
      res.json({ analytics });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch analytics" });
    }
  });

  // AI Agent Routes (Business Mode)
  app.post("/api/ai-agents", async (req, res) => {
    if (!(req as any).session.userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    try {
      const { name, description, prompt } = req.body;
      const agent = await storage.createAIAgent({
        userId: (req as any).session.userId,
        name,
        description,
        prompt,
      });

      res.status(201).json({ agent });
    } catch (error) {
      res.status(500).json({ error: "Failed to create AI agent" });
    }
  });

  app.get("/api/ai-agents", async (req, res) => {
    if (!(req as any).session.userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    try {
      const agents = await storage.getUserAIAgents((req as any).session.userId);
      res.json({ agents });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch AI agents" });
    }
  });

  app.delete("/api/ai-agents/:id", async (req, res) => {
    if (!(req as any).session.userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    try {
      await storage.deleteAIAgent(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete AI agent" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
