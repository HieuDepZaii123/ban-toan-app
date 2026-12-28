import { useChat } from "./useChat";
import { useLang } from "./useLang";
import { t } from "../lib/text.ts";

export function ChatPanel() {
  const lang = useLang();
  const { messages, loading, error, sendMessage, clearChat, demoMode } = useChat();

  const handleSend = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const input = e.currentTarget.elements.namedItem("message");
    if (!(input instanceof HTMLInputElement)) return;
    const content = input.value.trim();
    if (!content) return;

    input.disabled = true;
    await sendMessage(content);
    input.value = "";
    input.disabled = false;
  };

  return (
    <div className="chat-panel max-w-2xl mx-auto space-y-4 p-4">
      <h3 className="text-lg font-medium">{t(lang, "Trợ lý toán", "Math Tutor")}</h3>

      {/* Demo mode indicator */}
      {demoMode && (
        <div className="p-3 bg-blue-50 rounded">
          <p className="text-sm text-blue-800">
            {t(lang, "Đang dùng câu trả lời minh họa. Cấu hình khóa AI để bật trợ giảng trực tuyến.", "Using demo responses. Configure AI keys for live tutoring.")}
          </p>
        </div>
      )}

      {/* Chat messages */}
      <div className="space-y-2 max-h-80 overflow-y-auto">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`p-3 rounded ${msg.role === "user" ? "bg-blue-100 float-right" : "bg-gray-100"}`}
          >
            <p className="text-sm">{msg.content}</p>
          </div>
        ))}
      </div>

      {/* Error message */}
      {error && (
        <div className="p-3 bg-red-100 rounded text-red-800 text-sm">
          {error}
        </div>
      )}

      {/* Send form */}
      <form onSubmit={handleSend} className="flex gap-2">
        <input
          type="text"
          name="message"
          placeholder={t(lang, "Nhập câu hỏi toán học...", "Enter math question...")}
          required
          disabled={loading}
          className="flex-1 border rounded p-2"
        />
        <button
          type="submit"
          disabled={loading}
          className="border rounded px-4 py-2"
        >
          {loading ? "Đang gửi..." : "Gửi"}
        </button>
      </form>

      {/* Clear chat button */}
      {messages.length > 0 && (
        <button
          onClick={clearChat}
          className="mt-2 text-sm text-gray-500 underline"
        >
          {t(lang, "Xóa cuộc hội thoại", "Clear chat")}
        </button>
      )}
    </div>
  );
}

export default ChatPanel;