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
  
      const data = await response.json();
      return data;
  
    } catch (error) {
      console.error("API Error:", error);
      return { status: "error", message: "Network error" };
    }
  }