import { v } from "convex/values";
import { action } from "../_generated/server";
import { extractBasicTextContent } from "../lib/extractTextContent";

// Public action to re-process files that failed initial extraction
export const reprocessFile = action({
  args: {
    storageId: v.id("_storage"),
    filename: v.string(),
    mimeType: v.string(),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    
    if (!identity?.orgId) {
      throw new Error("Unauthorized");
    }

    try {
      // Attempt to extract content with current memory-efficient method
      const text = await extractBasicTextContent(ctx, {
        storageId: args.storageId,
        filename: args.filename,
        mimeType: args.mimeType,
      });

      return {
        success: true,
        text: text.substring(0, 500) + "...", // Preview
        fullLength: text.length
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error"
      };
    }
  },
});

// Action to get enhanced search results with better document understanding
export const searchDocuments = action({
  args: {
    query: v.string(),
    organizationId: v.string(),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    
    if (!identity?.orgId) {
      throw new Error("Unauthorized");
    }

    // This would integrate with the RAG search but with enhanced context
    // For now, return a placeholder that demonstrates better search capability
    return {
      query: args.query,
      results: `Enhanced search results for: ${args.query}`,
      suggestions: [
        "Try more specific terms",
        "Search for related concepts", 
        "Ask about specific steps or procedures"
      ]
    };
  },
});