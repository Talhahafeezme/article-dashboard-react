import axios from 'axios';

// ✅ Base API URL
export const API_BASE = process.env.REACT_APP_API_BASE || 'https://innotechlab.cloud/wp-json';

/**
 * ✅ Exported: Get Authorization header (JWT)
 */
export function getAuthHeader() {
  const token = localStorage.getItem('authToken') || process.env.REACT_APP_JWT_TOKEN || '';
  return token
    ? { Authorization: token.startsWith('Bearer ') ? token : `Bearer ${token}` }
    : {};
}

/**
 * ✅ Fetch list of articles
 */
export async function fetchArticles({ page = 1, per_page = 10, search = '' } = {}) {
  const url = `${API_BASE}/article/v1/list?page=${page}&per_page=${per_page}${
    search ? `&search=${encodeURIComponent(search)}` : ''
  }`;
  const headers = getAuthHeader();
  const resp = await axios.get(url, { headers });
  return resp.data;
}

/**
 * ✅ Update reading_time via custom endpoint
 */
export async function updateReadingTime(articleId, readingTime) {
  const url = `${API_BASE}/article/v1/update-reading`;
  const headers = { ...getAuthHeader(), 'Content-Type': 'application/json' };
  const body = { article_id: articleId, reading_time: parseInt(readingTime, 10) };

  try {
    const resp = await axios.post(url, body, { headers });
    return resp.data;
  } catch (error) {
    console.error('Error updating reading time:', error.response?.data || error.message);
    throw error;
  }
}
