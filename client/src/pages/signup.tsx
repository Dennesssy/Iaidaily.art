import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link, useLocation } from "wouter";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { AlertCircle, Loader2 } from "lucide-react";

export default function Signup() {
  const [, setLocation] = useLocation();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    displayName: "",
  });
  const [error, setError] = useState("");

  const signupMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Signup failed");
      }
      return res.json();
    },
    onSuccess: () => {
      setLocation("/");
    },
    onError: (err: Error) => {
      setError(err.message);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!formData.username || !formData.email || !formData.password) {
      setError("Please fill in all fields");
      return;
    }
    signupMutation.mutate(formData);
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        {/* Header */}
        <div className="space-y-3 text-center">
          <Link href="/">
            <h1 className="font-display font-bold text-2xl cursor-pointer hover:text-primary transition">CreativeHub</h1>
          </Link>
          <h2 className="font-display font-bold text-xl">Join the creative community</h2>
          <p className="text-muted-foreground">Start creating and sharing amazing content</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="tactile-card p-8 space-y-6">
          {error && (
            <div className="flex gap-3 p-4 rounded-lg bg-red-500/10 border border-red-500/30">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-medium">Username</label>
            <div className="flex items-center rounded-lg border border-input bg-background px-3 py-2">
              <span className="text-sm font-medium text-muted-foreground mr-2">iaidaily.art/</span>
              <input
                type="text"
                placeholder="your_username"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                disabled={signupMutation.isPending}
                data-testid="input-username"
                className="flex-1 bg-transparent outline-none text-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Email</label>
            <Input
              type="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              disabled={signupMutation.isPending}
              data-testid="input-email"
              className="rounded-lg"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Display Name</label>
            <Input
              type="text"
              placeholder="Your Name"
              value={formData.displayName}
              onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
              disabled={signupMutation.isPending}
              data-testid="input-displayname"
              className="rounded-lg"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Password</label>
            <Input
              type="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              disabled={signupMutation.isPending}
              data-testid="input-password"
              className="rounded-lg"
            />
          </div>

          <Button
            type="submit"
            disabled={signupMutation.isPending}
            className="w-full rounded-lg h-10 gap-2"
            data-testid="button-signup"
          >
            {signupMutation.isPending ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Creating account...
              </>
            ) : (
              "Create Account"
            )}
          </Button>
        </form>

        {/* Footer */}
        <div className="text-center text-sm space-y-3">
          <p className="text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login">
              <span className="text-primary hover:underline cursor-pointer">Sign in</span>
            </Link>
          </p>
          <p className="text-muted-foreground">
            <Link href="/landing">
              <span className="text-primary hover:underline cursor-pointer">← Back to landing</span>
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
