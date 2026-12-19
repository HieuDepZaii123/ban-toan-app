// Short bilingual lessons also work without a model. Each question has an exact rational answer.
type Card = {
  subject: RegExp;
  vi: [string, string, string, string];
  en: [string, string, string, string];
  answer: [number, number];
};
const cards: Card[] = [
  {
    subject: /^(?:phân số|fractions?|a fraction)$/iu,
    vi: ["Phân số $a/b$ biểu diễn phép chia a cho b, với a, b nguyên và $b\\ne0$.", "Chia một chiếc bánh thành 4 phần bằng nhau. Lấy 3 phần thì được $3/4$ chiếc bánh.", "Một thanh sô-cô-la có 8 miếng bằng nhau. Ăn 2 miếng thì còn lại bao nhiêu phần của thanh?", "Lấy tổng số miếng trừ đi số đã ăn. Mẫu số vẫn là số miếng ban đầu."],
    en: ["A fraction $a/b$ means a divided by b, with integers a and b and $b\\ne0$.", "Cut a cake into four equal parts. Three parts give $3/4$ of the cake.", "You eat 2 of 8 equal pieces of chocolate. What fraction of the bar remains?", "Subtract the pieces eaten from the total. The denominator is the original total."],
    answer: [3, 4],
  },
  {
    subject: /^(?:phương trình bậc hai|quadratic equations?|a quadratic equation)$/iu,
    vi: ["Phương trình bậc hai có dạng $ax^2+bx+c=0$, với $a\\ne0$. Dấu của $\\Delta=b^2-4ac$ cho biết số nghiệm thực.", "Với $x^2-4x+4=0$, ta có $(x-2)^2=0$, nên 2 là nghiệm kép.", "Tính biệt thức của $x^2-5x+6=0$.", "Hệ số b âm. Đặt b trong ngoặc khi bình phương, sau đó trừ $4ac$."],
    en: ["A quadratic equation has the form $ax^2+bx+c=0$ with $a\\ne0$. The sign of $\\Delta=b^2-4ac$ determines the number of real roots.", "For $x^2-4x+4=0$, we have $(x-2)^2=0$, so 2 is a double root.", "Find the discriminant of $x^2-5x+6=0$.", "Coefficient b is negative. Square it in parentheses, then subtract $4ac$."],
    answer: [1, 1],
  },
  {
    subject: /^(?:xác suất|probability)$/iu,
    vi: ["Xác suất đo khả năng xảy ra của một biến cố, từ 0 đến 1.", "Với xúc xắc công bằng, 3 trong 6 mặt là số chẵn nên xác suất ra số chẵn là $3/6=1/2$.", "Gieo hai xúc xắc công bằng, độc lập. Biết ít nhất một mặt là 6, xác suất tổng bằng 9 là bao nhiêu?", "Có 11 cặp có thứ tự chứa mặt 6. Tìm những cặp trong số đó có tổng là 9."],
    en: ["Probability measures how likely an event is, from 0 to 1.", "Three of the six equally likely faces of a fair die are even, so the probability of an even roll is $3/6=1/2$.", "Roll two independent fair dice. Given at least one six, what is the probability of a total of nine?", "There are 11 ordered pairs containing a six. Which of these sum to nine?"],
    answer: [2, 11],
  },
  {
    subject: /^(?:đạo hàm|derivatives?|a derivative)$/iu,
    vi: ["Đạo hàm tại một điểm là tốc độ thay đổi tức thời, xác định bằng giới hạn hữu hạn của tỉ số thay đổi khi độ tăng tiến về 0.", "Với $f(x)=x^2$, tỉ số $((x+h)^2-x^2)/h=2x+h$ khi $h\\ne0$. Cho h tiến về 0 được $f'(x)=2x$.", "Với $f(x)=x^2$, độ dốc tiếp tuyến tại $x=3$ bằng bao nhiêu?", "Tìm đạo hàm trước rồi thay hoành độ tiếp điểm."],
    en: ["A derivative is an instantaneous rate of change, defined by the finite limit of the difference quotient as the increment tends to zero.", "For $f(x)=x^2$, the quotient $((x+h)^2-x^2)/h=2x+h$ for $h\\ne0$. Taking the limit gives $f'(x)=2x$.", "For $f(x)=x^2$, what is the tangent slope at $x=3$?", "Differentiate first and then substitute the x-coordinate."],
    answer: [6, 1],
  },
];

export function studyCard(text: string, previous: string, en: boolean, activity: unknown) {
  const lang = en ? "en" : "vi";
  const key = text.trim().replace(/[?.!]$/, "").replace(/^what (is|are) /i, "").replace(/ là gì$/i, "");
  const card = cards.find(c => c.subject.test(key));
  if (card) {
    const [concept, example, question] = card[lang];
    if (activity === "practice") return question;
    if (activity === "lesson") return [concept,example,question].join("\n");
    return [concept, example].join("\n");
  }
  const task = cards.find(c => previous.endsWith(c.vi[2]) || previous.endsWith(c.en[2]));
  if (!task) return "";
  const [, , question, hint] = task[lang];
  if (/^(?:gợi ý tiếp|next hint|giải thích cách khác|explain another way)$/iu.test(text)) return hint + "\n" + question;
  const m = /^(\d{1,16})(?:\s*\/\s*(\d{1,16})|[.,](\d{1,16}))?$/.exec(text.trim());
  if (!m) return "";
  const d = m[2] ? BigInt(m[2]) : 10n ** BigInt(m[3]?.length ?? 0);
  const n = BigInt(m[1]! + (m[3] ?? ""));
  if (!d) return (en ? "A denominator cannot be zero." : "Mẫu số phải khác 0.") + "\n" + question;
  if (n*BigInt(task.answer[1]) === d*BigInt(task.answer[0])) {
    return en ? "Your value is correct. How can you justify it?" : "Giá trị bạn tìm được đúng rồi. Bạn giải thích cách tính được không?";
  }
  return (en ? "Try again. " : "Thử lại nhé. ") + hint + "\n" + question;
}
