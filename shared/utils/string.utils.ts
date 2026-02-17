/**
 * String Utility Functions
 * Common string operations that can be used across the application
 */

/**
 * Capitalize the first letter of a string
 */
export function capitalize(str: string): string {
  if (!str || str.length === 0) return str;
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

/**
 * Convert string to title case (each word capitalized)
 */
export function toTitleCase(str: string): string {
  if (!str || str.length === 0) return str;
  return str.replace(/\w\S*/g, (txt) => 
    txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
  );
}

/**
 * Convert string to camel case
 */
export function toCamelCase(str: string): string {
  if (!str || str.length === 0) return str;
  return str.replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) => 
    index === 0 ? word.toLowerCase() : word.toUpperCase()
  ).replace(/\s+/g, '');
}

/**
 * Convert string to snake case
 */
export function toSnakeCase(str: string): string {
  if (!str || str.length === 0) return str;
  return str.replace(/\W+/g, ' ')
    .split(/ |\B(?=[A-Z])/)
    .map(word => word.toLowerCase())
    .join('_');
}

/**
 * Convert string to kebab case
 */
export function toKebabCase(str: string): string {
  if (!str || str.length === 0) return str;
  return str.replace(/\W+/g, ' ')
    .split(/ |\B(?=[A-Z])/)
    .map(word => word.toLowerCase())
    .join('-');
}

/**
 * Truncate string to specified length with ellipsis
 */
export function truncate(str: string, maxLength: number, suffix: string = '...'): string {
  if (!str || str.length <= maxLength) return str;
  return str.slice(0, maxLength - suffix.length) + suffix;
}

/**
 * Check if string is empty or only whitespace
 */
export function isEmpty(str: string): boolean {
  return !str || str.trim().length === 0;
}

/**
 * Check if string contains only whitespace
 */
export function isWhitespace(str: string): boolean {
  return !str || /^\s*$/.test(str);
}

/**
 * Remove extra whitespace and normalize spaces
 */
export function normalizeSpaces(str: string): string {
  if (!str) return str;
  return str.replace(/\s+/g, ' ').trim();
}

/**
 * Escape HTML special characters
 */
export function escapeHtml(str: string): string {
  if (!str) return str;
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/**
 * Unescape HTML special characters
 */
export function unescapeHtml(str: string): string {
  if (!str) return str;
  const div = document.createElement('div');
  div.innerHTML = str;
  return div.textContent || div.innerText || '';
}

/**
 * Generate a random string of specified length
 */
export function randomString(length: number, chars: string = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'): string {
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * Generate a random alphanumeric string
 */
export function randomAlphanumeric(length: number): string {
  return randomString(length, 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789');
}

/**
 * Generate a random numeric string
 */
export function randomNumeric(length: number): string {
  return randomString(length, '0123456789');
}

/**
 * Check if string is a valid email
 */
export function isValidEmail(email: string): boolean {
  if (!email) return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Check if string is a valid URL
 */
export function isValidUrl(url: string): boolean {
  if (!url) return false;
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * Check if string is a valid UUID
 */
export function isValidUuid(uuid: string): boolean {
  if (!uuid) return false;
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(uuid);
}

/**
 * Mask sensitive information (e.g., credit card numbers, emails)
 */
export function maskString(str: string, visibleChars: number = 4, maskChar: string = '*'): string {
  if (!str || str.length <= visibleChars) return str;
  const start = str.substring(0, visibleChars);
  const end = str.substring(str.length - visibleChars);
  const middle = maskChar.repeat(str.length - (visibleChars * 2));
  return start + middle + end;
}

/**
 * Count words in a string
 */
export function countWords(str: string): number {
  if (!str || str.trim().length === 0) return 0;
  return str.trim().split(/\s+/).length;
}

/**
 * Extract numbers from a string
 */
export function extractNumbers(str: string): number[] {
  if (!str) return [];
  const matches = str.match(/\d+/g);
  return matches ? matches.map(Number) : [];
}

/**
 * Format bytes to human readable string
 */
export function formatBytes(bytes: number, decimals: number = 2): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

/**
 * Pluralize a word based on count
 */
export function pluralize(word: string, count: number): string {
  if (count === 1) return word;
  
  // Simple pluralization rules
  if (word.endsWith('y')) {
    return word.slice(0, -1) + 'ies';
  } else if (word.endsWith('s') || word.endsWith('sh') || word.endsWith('ch') || word.endsWith('x') || word.endsWith('z')) {
    return word + 'es';
  } else {
    return word + 's';
  }
}

/**
 * Slugify a string for URLs
 */
export function slugify(str: string): string {
  if (!str) return str;
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove non-word chars
    .replace(/[\s_-]+/g, '-') // Replace spaces and underscores with hyphens
    .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
}
