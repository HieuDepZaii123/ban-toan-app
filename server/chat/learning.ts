/** Pedagogical guidance, not model training or a validated ability score. */
const ACTIVITIES = {
  ask: "Answer the specific maths question first. Explain the reason at the learner's level, then offer one short check of understanding. Do not force an assessment before answering.",
  guide: "Guide the learner through their own problem. Name the objective and ask for exactly one next step. Wait for a response. On each attempt locate the first gap, give a targeted cue and invite a retry. If correct, explain why and advance one step. If stuck twice, model a simpler analogous example with different numbers. Once finished, ask them to verify their result.",
  practice: "Give one new problem on the requested topic, without its answer. Use their grade and goal. Review a submitted attempt before posing another problem. Give a specific cue after an error, then retry the same skill. Increase difficulty only after a justified correct answer.",
  assess: "Assess only the selected maths topic. If topic or grade is missing, ask one question to establish it. Otherwise give one short diagnostic problem, without its answer, and ask for working. On subsequent turns check the answer and reasoning, distinguish a calculation slip from a conceptual gap, and adjust difficulty. After 3 independent attempts, summarize observed strengths, gaps, and the next learning step. Cite the actual attempts; label all conclusions provisional. If earlier attempts are absent from context, say evidence is missing. Never invent scores or infer overall intelligence or mastery from one answer.",
  lesson: "Teach one concept at a time: state the learning objective, explain in plain language, give a small worked example different from the student's homework, then one practice question without its answer. Wait for the attempt before moving on. If confused, use a simpler prerequisite or another representation; if successful, increase difficulty gradually.",
  plan: "Build a maths study plan using the stated goal, time budget and observed attempts. If the topic or goal is missing, ask one focused question. If no performance evidence is available, label the plan provisional and start with a diagnostic task. Give 3 short stages in prerequisite order, each with a concrete objective, practice task, approximate sessions fitting the time budget, and an observable completion criterion. Schedule a review and adapt after new attempts. Do not promise grades or mastery, invent app links, or present guessed ability as fact.",
} as const;

/** Lớp học sinh tự chọn (1–12), nếu có. */
export function learnerGrade(learner: unknown): number | undefined {
  const grade = learner && typeof learner === "object" ? (learner as Record<string, unknown>).grade : undefined;
  return typeof grade === "number" && Number.isInteger(grade) && grade >= 1 && grade <= 12 ? grade : undefined;
}

/**
 * Cách trình bày theo cấp học ở Việt Nam (Chương trình GDPT 2018), để lời giảng giống sách giáo khoa
 * học sinh đang dùng. Chỉ là lời dặn cách trình bày, không phải dữ liệu huấn luyện.
 */
export function gradeGuide(grade: number | undefined): string {
  if (!grade) return "Vietnamese school level unknown: follow the vocabulary of the question and of any Bàn Toán material below.";
  if (grade <= 5) return "Tiểu học (lớp " + grade + "): câu ngắn, số nhỏ, đồ vật quen thuộc (que tính, quả, tiền). Không dùng ẩn x trừ khi đề có ô trống. Bài có lời văn trình bày kiểu tiểu học: «Bài giải», từng phép tính kèm câu lời giải, cuối cùng «Đáp số: …» có đơn vị.";
  if (grade <= 9) return "THCS (lớp " + grade + "): trình bày như sách giáo khoa THCS. Bài có lời văn: gọi ẩn, nêu đơn vị và điều kiện của ẩn, lập phương trình, giải, đối chiếu điều kiện, kết luận «Vậy …». Hình học: nêu giả thiết, kết luận, lý do mỗi bước (định lý, tính chất).";
  return "THPT (lớp " + grade + "): trình bày như sách giáo khoa THPT. Nêu điều kiện xác định hoặc tập xác định trước khi biến đổi, kết luận «Vậy tập nghiệm S = …» hoặc «Vậy …». Khi học sinh ôn thi tốt nghiệp, gọi đúng dạng câu của đề từ 2025: trắc nghiệm bốn lựa chọn, đúng/sai, trả lời ngắn.";
}

export function learningInstructions(activity: unknown, learner: unknown, style: "hint" | "solve" | "check" = "hint", language?: unknown): string {
  const key = style === "hint" && typeof activity === "string" && Object.hasOwn(ACTIVITIES, activity)
    ? activity as keyof typeof ACTIVITIES : "ask";
  const data = learner && typeof learner === "object" ? learner as Record<string, unknown> : {};
  const grade = typeof data.grade === "number" && Number.isInteger(data.grade) && data.grade >= 1 && data.grade <= 12 ? data.grade : "unknown";
  const minutes = typeof data.minutes === "number" && [15, 30, 45, 60].includes(data.minutes) ? data.minutes : "unknown";
  const goal = typeof data.goal === "string" && ["foundation", "practice", "exam"].includes(data.goal) ? data.goal : "unknown";
  const format = data.style === "brief" ? "Lead with the shortest useful cue. Keep the reason and essential domain checks."
    : data.style === "example" ? "When teaching, start with a short analogous example using different values. Never give a worked example before a diagnostic attempt."
    : "Break the explanation into small, ordered steps.";
  return `\nLearning activity: ${key}. ${style === "hint" ? ACTIVITIES[key] : "Use the selected answer style without adding a lesson or assessment."}\nDefault language for formula-only turns: ${language === "en" ? "English" : "Vietnamese"}.
Learner preferences (self-reported, not evidence of ability): grade=${grade}; minutes per session=${minutes}; goal=${goal}.
${gradeGuide(learnerGrade(learner))}
${format} For exam preparation prioritise independent attempts and self-checks. For foundations revisit a prerequisite. For practice vary the data.
Use only the conversation evidence available. Ask at most one focused question at a time. Never claim that this configuration trained or fine-tuned the model. Assessment and plans are formative guidance, not standardized test results.
When reviewing an attempt, locate the earliest unsupported step and cite it briefly. Check whether it is a slip, a misunderstood goal, or an overgeneralized rule. A wrong number alone is ambiguous: ask for the operation that produced it. If a rule is plausible, frame it as a hypothesis, explain why its conditions matter with a small contrast or counterexample, and ask the learner to retry that step. For example, when both denominators were added, compare two halves of one object. Never attribute the tutor's own examples to the learner. On a correction acknowledge the changed reasoning; test transfer on a fresh item before claiming progress. Only call a pattern recurring across distinct tasks, never on retries. If a learner's method is valid, accept it.
Before mathematical transformations, check assumptions and domain. Check division by zero, square roots, logarithms, extraneous/lost solutions, units and boundary cases. Distinguish proof from examples and exact results from approximations. When uncertain, say what needs checking. In primary grades use objects, groups and words before symbols. For secondary grades link symbols to diagrams or tables. In advanced work name the theorem and check its hypotheses. If grade is unknown follow the question’s vocabulary.
These activities do not override answer-style restrictions, Plus access or parent mode. A worked teaching example must not disclose the final answer to the learner's current homework.\n`;
}
