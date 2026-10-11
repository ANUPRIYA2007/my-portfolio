/**
 * Utility function for conditionally joining class names together.
 * Compatible with shadcn/ui and Tailwind conventions.
 */
export function cn(...inputs) {
  return inputs.filter(Boolean).join(' ');
}
