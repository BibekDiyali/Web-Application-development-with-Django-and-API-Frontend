
export const fetchMessage = async () => {
  try {
    const response = await fetch("http://127.0.0.1:8000/api/hello/");
    const data = await response.json();
    return data.message;
  } catch (error) {
    console.error("Failed to fetch message:", error);
    return "Could not load message";
  }
};
