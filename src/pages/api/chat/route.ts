import { freeCandidates } from "../../../../server/chat/free.ts";
import type { ApiResponse } from "../types.ts";

/**
 * Route a math question to the best available AI provider.
 * Returns step-by-step hints or full solution in demo mode.
 */
export default async function handler(req: { body: { question?: string; mode?: string } }, res: ApiResponse) {
  const { question, mode = "hint" } = req.body;

  if (typeof question !== "string" || !question.trim()) {
    return res.status(400).json({ error: "Câu hỏi không được rỗng" });
  }

  // Demo mode: use predefined responses
  if (mode === "demo") {
    const demoResponses: Record<string, string> = {
      "how do i solve 2x + 5 = 15": "Cách giải phương trình 2x + 5 = 15:\n1. Trừ 5 hai vế: 2x = 15 - 5 = 10\n2. Chia cho 2: x = 10 : 2 = 5\n=> Kết quả: x = 5",
      "what is the area of a circle with radius 3": "Diện tích hình tròn bán kính r là: S = πr² = π × 3² = 9π ≈ 28,27 cm²",
      "tính abc": "Công thức vị trí trung bình của tam giác: trọng tâm giao nhau của ba trung điểm cạnh. Với tam giác có đỉnh A, B, C, trọng tâm G là điểm giao của ba đường trung chỉnh.",
      "tính diện tích tam giác": "Diện tích tam giác = 1/2 × cơ sở × chiều cao. Với tam giác vuông: diện tích = 1/2 × cạnh thứ nhất × cạnh thứ hai.",
      "hàm bậc hai": "Hàm bậc hai là y = ax² + bx + c (a ≠ 0). Đỉnh tại (-b/2a; f(-b/2a)). Nghiệm tại x₁,₂ = (-b ± √(b²-4ac))/2a.",
      "phương trình bậc hai": "Công thức nghiệm: x = (-b ± √(b²-4ac))/2a. Khi Δ = b²-4ac > 0: 2 nghiệm khác nhau. Khi Δ = 0: nghiệm kép. Khi Δ < 0: vô nghiệm (trong ℝ).",
      "hàm mũ": "Hàm mũ là y = aˣ (a > 0, a ≠ 1). Đặc điểm: sempre đi qua điểm (0; 1), tăng nếu a > 1, giảm nếu 0 < a < 1.",
      "phân phối chuẩn": "Phân phối chuẩn N(μ, σ²) có mật độ: f(x) = 1/(σ√(2π)) · e^(-(x-μ)²/(2σ²)). Quy tắc 68-95-99.7: 68% dữ liệu trong μ±σ, 95% trong μ±2σ, 99.7% trong μ±3σ.",
      default: "Câu hỏi toán học. Vui lòng thử lại với câu hỏi rõ ràng hơn.",
    };

    const response = demoResponses[question.toLowerCase()] || demoResponses.default;
    return res.status(200).json({ response, mode: "demo", provider: "demo" });
  }

  // Try free AI providers in order
  const candidates = freeCandidates();

  if (candidates.length === 0) {
    return res.status(200).json({
      response:
        "Hiện tại chưa có nhà cung cấp AI có sẵn. Vui lòng cấu hình khóa API (GROQ_API_KEY, GEMINI_API_KEY, OPENROUTER_API_KEY, v.v.) hoặc dùng chế độ demo.",
      mode: "no-provider",
      provider: "none",
    });
  }

  // Try each provider until one works
  for (const candidate of candidates) {
    try {
      const response = await fetchAIQuestion(candidate, question);
      return res.status(200).json({
        response,
        mode: "ai",
        provider: candidate.id,
        model: candidate.model,
      });
    } catch (error) {
      console.error(`AI provider ${candidate.id} failed:`, error);
      continue;
    }
  }

  // If all providers failed
  return res.status(200).json({
    response:
      "Xin lỗi, tất cả các nhà cung cấp AI hiện tại đều gặp sự cố. Vui lòng thử lại sau hoặc dùng chế độ demo.",
    mode: "error",
    provider: "all-failed",
  });
}

/**
 * Fetch a math question from an AI provider.
 */
async function fetchAIQuestion(candidate: { id: string; baseURL: string; apiKey: string; model: string }, question: string) {


  const payload = {
    model: candidate.model,
    messages: [{ role: "user", content: question }],
    temperature: 0.7,
  };

  const res = await fetch(`${candidate.baseURL}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${candidate.apiKey}`,
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15000),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Provider ${candidate.id} returned ${res.status}: ${errText}`);
  }

  const data = await res.json();
  if (data && typeof data === "object" && "choices" in data && Array.isArray(data.choices)) {
    const content = data.choices[0]?.message?.content;
    if (typeof content === "string" && content.trim()) return content;
  }
  throw new Error("Empty provider response");
}

export const config = {
  api: {
    bodyParser: {
      sizeLimit: "2mb", // giới hạn kích thước body request
    },
  },
};