/**
 * Safely resolves local asset paths for static sites (Vite build, GH Pages, file:// protocol).
 * Ensures encoded URLs and base path handling.
 */
export function getAssetPath(path) {
    if (!path) return '';
    
    // If it's an external URL (http:// or https://), return as is
    if (path.startsWith('http://') || path.startsWith('https://')) {
        return path;
    }
    
    // Strip leading slash if present
    const cleanPath = path.startsWith('/') ? path.slice(1) : path;
    
    // Get base URL from Vite environment or default to './'
    const baseUrl = import.meta.env.BASE_URL || './';
    const prefix = baseUrl.endsWith('/') ? baseUrl : baseUrl + '/';

    // Encode path segments to handle spaces, quotes, and special chars properly
    const encodedSegments = cleanPath.split('/').map(segment => encodeURIComponent(segment));
    
    return prefix + encodedSegments.join('/');
}
