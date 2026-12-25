import type { Pair, Track } from "./types.ts";
import type { Source } from "./sources.ts";

export type StudyMethod = {
  id: string;
  title: Pair;
  why: Pair;
  how: Pair[];
  evidence: Pair;
  sources: Source[];
};

export type TrackStudy = {
  do: Pair;
  avoid: Pair;
  check: Pair;
};

export type StudySkills = {
  title: Pair;
  intro: Pair;
  methods: StudyMethod[];
  session: { title: Pair; intro: Pair; steps: Pair[] };
  week: { title: Pair; intro: Pair; steps: Pair[] };
  tracks: Record<Track, TrackStudy>;
  limits: Pair;
};

// General learning principles from the cited reviews and practice guide.
// They are study suggestions, not a guarantee of results for every learner.
export const studySkills: StudySkills = {
  title: ["Kỹ năng học và phương pháp học hiệu quả", "Study skills and effective learning methods"],
  intro: [
    "Không có mẹo nào thay thế việc tự giải bài. Các phương pháp dưới đây dựa trên nghiên cứu về trí nhớ và phản hồi, nên thử theo thứ tự: tự nhớ lại, giãn cách, xen kẽ, học từ ví dụ mẫu, sửa lỗi có phản hồi và tự giải thích.",
    "No trick replaces solving problems yourself. The methods below draw on research on memory and feedback; try them in this order: retrieval, spacing, interleaving, worked examples, feedback on errors and self-explanation.",
  ],
  methods: [
    {
      id: "retrieval",
      title: ["Tự nhớ trước khi mở đáp án", "Retrieve before you look"],
      why: [
        "Đọc lại tạo cảm giác quen, nhưng tự viết công thức hoặc quy trình từ bộ nhớ rồi mới đối chiếu mới cho biết mình thực sự nhớ được gì.",
        "Rereading feels familiar, but writing the formula or procedure from memory and only then checking shows what you can actually recall.",
      ],
      how: [
        ["Đóng tài liệu, viết ra giấy quy tắc, đơn vị và một ví dụ.", "Close the notes and write the rule, units and one example on paper."],
        ["Mở lại, đánh dấu chỗ thiếu hoặc sai rồi sửa bằng bút khác màu.", "Reopen, mark gaps or errors and correct them in a different colour."],
        ["Vài ngày sau, tự nhớ lại lần nữa mà không xem bản sửa trước.", "A few days later, retrieve it again without looking at the correction first."],
      ],
      evidence: [
        "Trong thí nghiệm của Roediger và Karpicke (2006), tự kiểm tra giúp nhớ lâu hơn đọc lại với cùng thời lượng học.",
        "In Roediger and Karpicke’s (2006) experiment, self-testing improved later retention more than rereading for the same study time.",
      ],
      sources: ["testing"],
    },
    {
      id: "spacing",
      title: ["Học cách quãng thay vì dồn một buổi", "Space practice instead of cramming"],
      why: [
        "Mỗi lần nhớ lại sau một quãng nghỉ tốn công hơn, nhưng các lần ôn rải theo ngày thường giữ được lâu hơn một buổi liền mạch.",
        "Retrieving after a gap takes more effort, but reviews spread across days usually last longer than one long session.",
      ],
      how: [
        ["Chia một chủ đề thành ba buổi ngắn 20–30 phút ở ba ngày khác nhau.", "Split a topic into three short 20–30 minute sessions on different days."],
        ["Buổi sau bắt đầu bằng hai câu tự nhớ từ buổi trước rồi mới học nội dung mới.", "Start the next session by recalling two questions from the previous one before new material."],
        ["Ghi ngày ôn tiếp theo vào lịch; đừng chỉ dựa vào cảm giác đã thuộc.", "Put the next review date in your calendar; do not rely on a feeling of fluency."],
      ],
      evidence: [
        "Hướng dẫn thực hành của IES (Pashler và cộng sự, 2007) khuyến nghị học giãn cách và tự kiểm tra xen giữa các buổi học.",
        "The IES practice guide (Pashler et al., 2007) recommends spaced study and self-testing across study sessions.",
      ],
      sources: ["study"],
    },
    {
      id: "interleaving",
      title: ["Xen kẽ dạng bài sau khi đã biết cơ bản", "Interleave problem types once the basics work"],
      why: [
        "Làm liên tiếp cùng một dạng dễ thành thói quen tay; trộn các dạng buộc phải đọc đề, chọn phương pháp và kiểm tra điều kiện áp dụng.",
        "Doing one type in a block turns into hand routine; mixing types forces you to read the prompt, choose a method and check its conditions.",
      ],
      how: [
        ["Học xong từng dạng ở mức đúng cơ bản, rồi trộn hai đến ba dạng trong cùng một buổi.", "Reach basic accuracy on each type, then mix two or three types in one session."],
        ["Trước khi tính, viết một câu: dạng gì, dấu hiệu nào, vì sao không dùng cách kia.", "Before calculating, write one line: which type, which cue, why not the other method."],
        ["Đừng đổi dạng liên tục khi chưa hiểu một dạng; xen kẽ không thay thế bước làm quen ban đầu.", "Do not mix before you understand one type at all; interleaving does not replace initial learning."],
      ],
      evidence: [
        "IES xếp việc xen kẽ các loại bài tập là cách rải hoạt động học giúp người học phân biệt dạng bài.",
        "IES lists interleaving different kinds of practice problems as a way to space learning and help learners tell problem types apart.",
      ],
      sources: ["study"],
    },
    {
      id: "worked",
      title: ["Đọc ví dụ mẫu rồi tự giải lại", "Study a worked example, then solve it again"],
      why: [
        "Người mới học thường tiến bộ nhanh hơn khi nghiên cứu lời giải mẫu có giải thích từng bước rồi bỏ dần gợi ý, so với loay hoay với bài khó khi chưa có nền.",
        "Beginners often learn faster by studying a worked solution with each step explained and then fading hints, rather than struggling with hard problems without foundations.",
      ],
      how: [
        ["Che lời giải, tự nêu bước đầu tiên và lý do trước khi xem.", "Cover the solution and state the first step and its reason before reading."],
        ["Sau khi đọc, gấp tài liệu và làm lại toàn bộ ví dụ không nhìn.", "After reading, close the notes and redo the whole example unaided."],
        ["Làm một bài gần giống không có gợi ý, rồi tự đổi một dữ kiện để xem bước nào đổi.", "Solve one nearby problem without hints, then change one datum and see which step changes."],
      ],
      evidence: [
        "IES khuyến nghị kết hợp ví dụ mẫu với tự giải thích, sau đó giảm dần hướng dẫn để người học tự làm.",
        "IES recommends pairing worked examples with explanation, then gradually fading guidance so learners take over.",
      ],
      sources: ["study"],
    },
    {
      id: "feedback",
      title: ["Luyện có chủ đích và sửa lỗi ngay", "Deliberately practise one weak point with feedback"],
      why: [
        "Lặp lại điều đã làm đúng ít tạo tiến bộ bằng nhắm vào một bước còn sai và so kết quả với tiêu chí rõ ràng. Phản hồi hữu ích cho biết sai ở đâu và bước tiếp cần làm gì.",
        "Repeating what is already right helps less than targeting one wrong step and checking against a clear criterion. Useful feedback says where it went wrong and what to try next.",
      ],
      how: [
        ["Chọn một lỗi cụ thể trong bài gần nhất, ví dụ quên đổi đơn vị hoặc dùng sai mẫu số.", "Pick one specific error from the last attempt, such as forgetting units or using the wrong denominator."],
        ["Tự làm một bài tương tự, đối chiếu từng bước với lời giải chứ không chỉ xem đáp số.", "Try a similar problem and compare each step with the solution, not only the final answer."],
        ["Ghi lỗi vào sổ, hôm sau làm lại một bài cùng kiểu mà không xem trước lời giải.", "Log the error, then redo the same type next day without looking at the solution first."],
      ],
      evidence: [
        "Hattie và Timperley (2007) tổng hợp nghiên cứu cho thấy phản hồi về nhiệm vụ và cách làm hiệu quả hơn lời khen chung. Ericsson và cộng sự (1993) nhấn mạnh luyện tập có mục tiêu và phản hồi.",
        "Hattie and Timperley’s (2007) review found feedback about the task and how to proceed more useful than general praise. Ericsson et al. (1993) emphasised practice aimed at specific weaknesses with feedback.",
      ],
      sources: ["feedback", "deliberate"],
    },
    {
      id: "explain",
      title: ["Tự giải thích vì sao và đổi bối cảnh", "Explain why and change the context"],
      why: [
        "Trả lời được “vì sao bước này đúng” buộc nối quy tắc với điều kiện áp dụng. Tự tạo ví dụ hoặc đổi dữ kiện cho thấy mình hiểu đến đâu.",
        "Answering “why does this step hold” connects a rule to its conditions. Generating an example or changing the data shows how far the understanding goes.",
      ],
      how: [
        ["Sau mỗi bài, viết một câu giải thích vì sao phép biến đổi hợp lệ.", "After each problem, write one sentence on why the transformation is valid."],
        ["Đổi một số hoặc giả định, dự đoán kết quả thay đổi thế nào rồi mới bấm chạy.", "Change one number or assumption, predict how the result should change, then run it."],
        ["Giải thích cho một người khác hoặc cho chính mình trong 60 giây, không nhìn tài liệu.", "Explain it to someone else, or to yourself in 60 seconds, without notes."],
      ],
      evidence: [
        "Tự giải thích và tự tạo ví dụ nằm trong nhóm kỹ thuật có ích trong tổng quan của Dunlosky và cộng sự (2013), dù hiệu quả còn phụ thuộc nền tảng và cách dùng.",
        "Self-explanation and generating examples rank among useful techniques in Dunlosky et al.’s (2013) review, though effects depend on prior knowledge and how they are used.",
      ],
      sources: ["dunlosky", "study"],
    },
  ],
  session: {
    title: ["Một buổi tự học 45 phút", "A 45-minute study session"],
    intro: [
      "Dùng cho một chủ đề mới hoặc một mảng còn yếu. Điều chỉnh thời lượng theo sức tập trung, miễn là vẫn có bước tự nhớ và bước đối chiếu.",
      "Use this for a new topic or a weak area. Adjust the timings to your attention span, as long as recall and checking remain.",
    ],
    steps: [
      ["5 phút · Khởi động: không mở tài liệu, viết lại công thức hoặc quy trình của buổi trước rồi mới kiểm tra.", "5 min · Warm-up: with notes closed, write the previous session’s formula or procedure, then check."],
      ["10 phút · Học một ví dụ mẫu: che lời giải, nêu bước đầu, đọc từng bước và tự hỏi vì sao bước đó đúng.", "10 min · Study one worked example: cover the solution, state the first step, read each step and ask why it holds."],
      ["15 phút · Tự làm một bài kiểm tra không gợi ý, ghi rõ đơn vị và giả định.", "15 min · Solve one checkpoint unaided, writing units and assumptions explicitly."],
      ["10 phút · Đối chiếu từng bước với lời giải, tìm lỗi và ghi lại đúng loại lỗi.", "10 min · Compare each step with the solution, find the error and record its type."],
      ["5 phút · Viết ba câu hỏi ôn cho ngày mai và một việc sẽ làm lại.", "5 min · Write three recall questions for tomorrow and one task to redo."],
    ],
  },
  week: {
    title: ["Lịch 7 ngày cho một mảng mới", "Seven-day plan for a new area"],
    intro: [
      "Một tuần có bốn buổi học chính và một ngày nghỉ. Không cần học mọi ngày; khoảng nghỉ giúp lần nhớ sau khó hơn một chút và có ích hơn.",
      "A week has four main sessions and a rest day. You do not need to study daily; a gap makes the next recall a little harder and more useful.",
    ],
    steps: [
      ["Ngày 1 · Học nền và một ví dụ mẫu cho mỗi khái niệm chính.", "Day 1 · Learn the foundations and one worked example per key idea."],
      ["Ngày 2 · Tự nhớ lý thuyết, làm lại ví dụ và thử một bài kiểm tra ngắn.", "Day 2 · Recall the theory, redo the example and try a short checkpoint."],
      ["Ngày 3 · Làm một dự án nhỏ hoặc bài vận dụng; ghi lại chỗ phải xem lại.", "Day 3 · Try a mini-project or applied task; note what needed a second look."],
      ["Ngày 4 · Nghỉ hoặc học mảng khác để trí nhớ lắng lại.", "Day 4 · Rest or study another area to let memory settle."],
      ["Ngày 5 · Trộn bài cũ với bài mới, tự chọn phương pháp trước khi tính.", "Day 5 · Mix old and new problems, choosing the method before calculating."],
      ["Ngày 6 · Làm lại các bài từng sai mà không xem lời giải trước.", "Day 6 · Redo problems you previously missed without reading the solution first."],
      ["Ngày 7 · Tự kiểm tra không tài liệu; giải thích một ý cho người khác hoặc viết ra giấy.", "Day 7 · Self-test without notes; explain one idea to someone or on paper."],
    ],
  },
  tracks: {
    "ke-toan": {
      do: [
        "Mỗi nghiệp vụ viết bút toán Nợ/Có trước, rồi mới cộng báo cáo. Kiểm tra phương trình kế toán và đối chiếu lợi nhuận với dòng tiền.",
        "Write the debit and credit entry before aggregating statements. Check the accounting equation and reconcile profit with cash flow.",
      ],
      avoid: [
        "Cộng nhanh các dòng doanh thu mà không xác định kỳ ghi nhận, phần đã thu và phần còn nợ.",
        "Adding revenue rows quickly without deciding the period, cash received and amount still owed.",
      ],
      check: [
        "Với một nghiệp vụ, tự hỏi: tài sản nào tăng, tài sản nào giảm, vốn chủ thay đổi ở đâu?",
        "For one transaction ask: which asset rises, which falls and where does equity change?",
      ],
    },
    "du-lieu": {
      do: [
        "Viết câu hỏi trước khi viết truy vấn: một dòng là gì, mẫu số là ai? Thử tay trên năm dòng rồi mới dùng SQL hay bảng tính.",
        "Write the question before the query: what is one row and who is in the denominator? Work by hand on five rows before SQL or a spreadsheet.",
      ],
      avoid: [
        "Bấm tổng hợp rồi tin ngay bảng đầu tiên, không kiểm tra trùng khóa, ô trống và tổng số dòng.",
        "Trusting the first aggregate without checking duplicate keys, blanks and row counts.",
      ],
      check: [
        "Kết quả đổi thế nào nếu một ô trống là 0, hoặc nếu một dòng bị lặp?",
        "How would the result change if a blank were zero, or if a row were duplicated?",
      ],
    },
    "may-hoc": {
      do: [
        "Luôn dựng mốc đơn giản trước, chia tập theo thời gian hoặc nhóm, chỉ ước lượng chuẩn hóa trên tập học.",
        "Always build the simple baseline first, split by time or group, and fit scaling on the training set only.",
      ],
      avoid: [
        "Nhìn độ chính xác trên tập huấn luyện hoặc chọn ngưỡng sau khi đã xem tập kiểm tra.",
        "Judging by training accuracy or tuning a threshold after seeing the test set.",
      ],
      check: [
        "Nếu tỉ lệ ca hiếm là 2%, mô hình luôn đoán “không” đạt bao nhiêu phần trăm và bỏ sót gì?",
        "If the rare rate is 2%, what accuracy does “always no” get, and what does it miss?",
      ],
    },
    "dinh-luong": {
      do: [
        "Ghi rõ đơn vị, kỳ và mốc so sánh; tách lợi suất, phí và rủi ro thành từng bước. Kiểm tra bằng một kịch bản cực đoan.",
        "State units, period and base; separate returns, costs and risk into steps. Check with an extreme scenario.",
      ],
      avoid: [
        "Cộng phần trăm qua nhiều kỳ hoặc kết luận từ một chuỗi ngắn, không tính phí và không thử ngoài mẫu.",
        "Adding percentages across periods or concluding from a short series without costs or out-of-sample checks.",
      ],
      check: [
        "Tăng 50% rồi giảm 50% đưa giá trị về 75% hay 100% ban đầu? Vì sao?",
        "After a 50% rise and a 50% fall, is the value at 75% or 100% of the start? Why?",
      ],
    },
    "thuat-toan": {
      do: [
        "Phát biểu bất biến hoặc lý do đúng trước khi viết mã; thử với mảng rỗng, một phần tử, số âm và giá trị trùng nhau.",
        "State the invariant or correctness reason before coding; test empty input, one element, negatives and ties.",
      ],
      avoid: [
        "Nhớ mã theo mẫu mà không biết vì sao con trỏ hay cửa sổ được dịch sang phải.",
        "Memorising a template without knowing why a pointer or window may move right.",
      ],
      check: [
        "Thuật toán của bạn làm gì khi đầu vào rỗng hoặc mọi phần tử bằng nhau? Thời gian tăng thế nào khi n gấp đôi?",
        "What does your algorithm do on empty or all-equal input? How does running time change when n doubles?",
      ],
    },
    "lap-trinh-web": {
      do: [
        "Tái hiện lỗi bằng ví dụ nhỏ nhất, sửa một chỗ, kiểm tra lại trên trình duyệt hoặc API rồi viết kiểm thử hồi quy.",
        "Reproduce the bug with the smallest example, change one thing, recheck in the browser or API and add a regression test.",
      ],
      avoid: [
        "Sửa nhiều tệp cùng lúc rồi mới mở trang kiểm tra; bỏ qua thông báo lỗi và mã trạng thái HTTP.",
        "Changing several files before checking the page again; ignoring error messages and HTTP status codes.",
      ],
      check: [
        "Nếu mạng lỗi hoặc dữ liệu trả về rỗng, giao diện hiện gì? Người dùng bàn phím có làm được mọi thao tác không?",
        "If the network fails or data is empty, what does the interface show? Can a keyboard user complete every action?",
      ],
    },
  },
  limits: [
    "Bằng chứng về học tập là trung bình trên nhiều người và nhiều môn; hiệu quả còn tùy nền tảng, môn học và cách thực hiện. Các phương pháp trên không thay thế kiến thức nền hay giáo viên; nếu mắc kẹt lâu, hãy hỏi lại và nghỉ ngơi.",
    "Evidence on learning is averaged across people and subjects; effects vary with prior knowledge, topic and how a method is used. These methods do not replace foundations or a teacher; if you are stuck for long, ask and take a break.",
  ],
};
