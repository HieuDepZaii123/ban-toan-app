import { useState, useEffect, useRef } from "react";

/**
 * Hook for AI math tutor chat.
 * - Sends questions to AI provider
 * - Returns response, loading state, and error
 * - Supports demo mode when no API key is available
 */
export function useChat() {
  const [messages, setMessages] = useState<
    { role: "user" | "assistant"; content: string }[]
  >([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [demoMode, setDemoMode] = useState(false);

  // Check if we have any AI keys configured
  useEffect(() => {
    // In a real app, this would check the actual environment variables
    // For now, we'll just set demo mode
    setDemoMode(true); // Default to demo mode for development
  }, []);

  const sendMessage = async (content: string) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question: content, mode: demoMode ? "demo" : "hint" }),
      });

      if (!response.ok) {
        throw new Error("Lỗi kết nối với AI server");
      }

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        { role: "user", content },
        { role: "assistant", content: data.response || "Không có phản hồi" },
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Lỗi không xác định");
      setMessages((prev) => [
        ...prev,
        { role: "user", content },
        { role: "assistant", content: "Xin lỗi, có lỗi xảy ra. Vui lòng thử lại." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
  };

  return {
    messages,
    loading,
    error,
    sendMessage,
    clearChat,
    demoMode,
    setDemoMode,
  };
}

export default useChat;