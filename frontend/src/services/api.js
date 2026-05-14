export async function apiRequest(endpoint, options = {}) {
  try {
    const response = await fetch(
      `http://localhost/takaenda-system/backend/public/index.php${endpoint}`,
      {
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        },
        ...options
      }
    );

    if (!response.ok) {
      console.error("HTTP error:", response.status);
      return { status: "error", message: "Server error" };
    }

    const text = await response.text();

    if (!text) {
      console.error("Empty response from:", endpoint);
      return { status: "error", message: "Empty response" };
    }

    let data;

    try {
      data = JSON.parse(text);
    } catch (err) {
      console.error("JSON parse error:", text);
      return { status: "error", message: "Invalid JSON" };
    }

    return data;

  } catch (error) {
    console.error("API Error:", error);
    return { status: "error", message: "Network error" };
  }
}