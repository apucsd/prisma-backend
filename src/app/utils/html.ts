/**
 * Converts an HTML string to plain text.
 * @param html - The string containing HTML markup.
 * @returns The stripped plain text.
 */
/**
 * Converts an HTML string to plain text using Regex.
 * Best for Node.js environments where a DOM is not available.
 */
export const convertHtmlToText = (html: string): string => {
  if (!html) return "";

  return html
    // 1. Remove <style> and <script> tags and everything inside them
    .replace(/<(style|script)[^>]*>[\s\S]*?<\/\1>/gi, "")

    // 2. Replace block-level tags with newlines to prevent words from sticking together
    // This targets <div>, <p>, <br>, <li>, and Headers
    .replace(/<(br|p|div|h[1-6]|li)[^>]*>/gi, "\n")

    // 3. Strip all remaining HTML tags
    .replace(/<[^>]+>/g, "")

    // 4. Decode common HTML entities
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")

    // 5. Clean up whitespace: 
    // - Replace multiple spaces with a single space
    // - Replace 3+ consecutive newlines with just 2
    .replace(/[ \t]+/g, " ")
    .replace(/\n\s*\n\s*\n/g, "\n\n")
    .trim();
};