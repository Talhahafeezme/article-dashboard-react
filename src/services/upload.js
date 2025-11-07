import axios from "axios";
import { getAuthHeader } from "./api"; // we’ll export it in api.js for reuse

const API_BASE = process.env.REACT_APP_API_BASE || "https://innotechlab.cloud/wp-json";

/**
 * Uploads a thumbnail to WordPress and sets as featured image.
 * @param {number} articleId
 * @param {File} file
 */
export async function uploadThumbnail(articleId, file) {
  const url = `${API_BASE}/article/v1/upload-thumbnail`;
  const headers = getAuthHeader(); // includes Bearer token

  const formData = new FormData();
  formData.append("article_id", articleId);
  formData.append("file", file);

  try {
    const response = await axios.post(url, formData, {
      headers: {
        ...headers,
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Upload error:", error.response?.data || error.message);
    throw error;
  }
}
