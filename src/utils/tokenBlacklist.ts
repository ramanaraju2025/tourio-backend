// src/utils/tokenBlacklist.ts

class TokenBlacklist {
  private tokens = new Set<string>();

  add(token: string) {
    console.log("🚫 Blacklisting token:", token);
    this.tokens.add(token);
  }

  has(token: string) {
    return this.tokens.has(token);
  }

  clear() {
    this.tokens.clear();
  }
}

export const tokenBlacklist = new TokenBlacklist();
