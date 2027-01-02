/** Bilingual lessons; all commands are examples, never executed by the browser. */
type Pair = readonly [string, string];
export type DevOpsLesson = {
  id: string;
  title: Pair;
  concept: Pair;
  example: string;
  task: Pair;
  question: Pair;
  choices: readonly [Pair, Pair, Pair];
  correct: 0 | 1 | 2;
  explanation: Pair;
  source: Pair;
};

export const devopsLessons: readonly DevOpsLesson[] = [
  {
    "id": "linux",
    "title": [
      "Linux và dòng lệnh",
      "Linux and the command line"
    ],
    "concept": [
      "Linux là họ hệ điều hành thường dùng cho máy chủ và runner CI. Terminal là nơi chạy lệnh qua shell. Đường dẫn tương đối phụ thuộc thư mục hiện tại; quyền r/w/x lần lượt là đọc, ghi và thực thi (với thư mục, x cho phép đi qua).",
      "Linux is an operating-system family commonly used for servers and CI runners. A terminal runs commands through a shell. Relative paths depend on the current directory; r/w/x permissions mean read, write and execute (traverse for directories)."
    ],
    "example": "mkdir devops-lab\ncd devops-lab\npwd\nprintf 'PASS\\nFAIL\\n' > checks.log\nls -la\ncat checks.log\ngrep -n FAIL checks.log\nchmod u+rw checks.log",
    "task": [
      "Dùng thư mục thực hành mới, đọc log và tìm dòng thất bại. Không dùng quyền quản trị để sửa lỗi khi chưa hiểu nguyên nhân.",
      "Use a new practice directory, inspect the log and find the failing line. Do not use elevated privileges before understanding the problem."
    ],
    "question": [
      "Lệnh nào tìm các dòng có FAIL và số dòng?",
      "Which command finds FAIL lines and their line numbers?"
    ],
    "choices": [
      [
        "pwd",
        "pwd"
      ],
      [
        "grep -n FAIL checks.log",
        "grep -n FAIL checks.log"
      ],
      [
        "cd checks.log",
        "cd checks.log"
      ]
    ],
    "correct": 1,
    "explanation": [
      "grep tìm chuỗi; -n hiển thị số dòng. Kết quả của ví dụ là 2:FAIL.",
      "grep finds matching text; -n shows line numbers. The example returns 2:FAIL."
    ],
    "source": [
      "GNU Grep · Manual",
      "https://www.gnu.org/software/grep/manual/grep.html"
    ]
  },
  {
    "id": "git",
    "title": [
      "Git và nhánh",
      "Git and branches"
    ],
    "concept": [
      "Git quản lý phiên bản phân tán. Working tree là tệp đang sửa; staging area chọn nội dung cho commit; repository lưu lịch sử. Tạo nhánh riêng để thử thay đổi mà không ghi đè main.",
      "Git is distributed version control. The working tree holds edits, the staging area selects content for the next commit, and the repository stores history. Use a feature branch to work independently of main."
    ],
    "example": "git status\ngit switch -c feat/score-check\ngit diff\ngit add score.test.mjs\ngit diff --staged\ngit status --short",
    "task": [
      "Trong một repo thực hành đã có commit ban đầu, tạo nhánh rồi sửa score.test.mjs. So sánh diff trước và sau git add.",
      "In a practice repository with an initial commit, create a branch and edit score.test.mjs. Compare the diff before and after git add."
    ],
    "question": [
      "Sau khi git add, lệnh nào hiển thị thay đổi chuẩn bị commit?",
      "After git add, which command shows changes staged for commit?"
    ],
    "choices": [
      [
        "git log",
        "git log"
      ],
      [
        "git push",
        "git push"
      ],
      [
        "git diff --staged",
        "git diff --staged"
      ]
    ],
    "correct": 2,
    "explanation": [
      "git diff mặc định so working tree với index; git diff --staged so index với HEAD.",
      "git diff compares the working tree with the index; git diff --staged compares the index with HEAD."
    ],
    "source": [
      "Pro Git · Recording changes",
      "https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository"
    ]
  },
  {
    "id": "commit",
    "title": [
      "Commit và lịch sử thay đổi",
      "Commits and history"
    ],
    "concept": [
      "Commit ghi lại snapshot của nội dung đã stage cùng thông điệp và liên kết lịch sử. Chia công việc thành commit nhỏ, có mục đích rõ. Commit không tự gửi mã lên GitHub.",
      "A commit records a snapshot of the staged content, a message and history links. Make small, focused commits. Committing does not upload code to GitHub."
    ],
    "example": "git status\ngit diff --staged\ngit commit -m \"fix: validate score denominator\"\ngit log --oneline -5\ngit show HEAD",
    "task": [
      "Stage đúng tệp cần sửa trước khi commit. Đọc git show HEAD để kiểm tra nội dung; không đưa token, mật khẩu hoặc .env vào lịch sử.",
      "Stage only the intended files before committing. Read git show HEAD to inspect the result; keep tokens, passwords and .env files out of history."
    ],
    "question": [
      "Bạn commit nhưng chưa push. Mã mới nằm ở đâu?",
      "You commit but have not pushed. Where is the new revision?"
    ],
    "choices": [
      [
        "Trong lịch sử Git cục bộ",
        "In local Git history"
      ],
      [
        "Đã có trên GitHub",
        "Already on GitHub"
      ],
      [
        "Đã lên production",
        "Already in production"
      ]
    ],
    "correct": 0,
    "explanation": [
      "Commit cập nhật lịch sử cục bộ. Push mới gửi commit lên remote; deploy là một việc khác.",
      "Commit updates local history. Push sends commits to a remote; deployment is a separate operation."
    ],
    "source": [
      "Pro Git · Recording changes",
      "https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository"
    ]
  },
  {
    "id": "github",
    "title": [
      "GitHub và repository từ xa",
      "GitHub and remote repositories"
    ],
    "concept": [
      "GitHub lưu trữ repo Git, hỗ trợ Issues, review, Pull Requests và Actions. Remote origin là tên thường dùng cho repo từ xa, không phải bản thân Git. Fetch tải thông tin mới mà không tự tích hợp vào nhánh đang sửa.",
      "GitHub hosts Git repositories and supports issues, reviews, pull requests and Actions. The remote name origin conventionally points to a remote repository; it is not Git itself. Fetch retrieves new history without integrating it into your current branch."
    ],
    "example": "git remote -v\ngit fetch origin\ngit log --oneline HEAD..origin/main\ngit push -u origin feat/score-check",
    "task": [
      "Dùng repo học tập của chính bạn, có quyền push và remote origin đã thiết lập. Kiểm tra URL và nhánh trước khi push. Không push bí mật hoặc dữ liệu học sinh.",
      "Use your own practice repository with push permission and an existing origin remote. Check the remote URL and branch before pushing. Never push secrets or student data."
    ],
    "question": [
      "Lệnh nào cập nhật thông tin remote mà không tự merge nhánh đang làm?",
      "Which command updates remote information without merging into the current branch?"
    ],
    "choices": [
      [
        "git commit",
        "git commit"
      ],
      [
        "git fetch origin",
        "git fetch origin"
      ],
      [
        "git push",
        "git push"
      ]
    ],
    "correct": 1,
    "explanation": [
      "Fetch cập nhật remote-tracking refs. Bạn có thể xem diff/log rồi quyết định cách tích hợp.",
      "Fetch updates remote-tracking refs. Inspect the diff/log before deciding how to integrate."
    ],
    "source": [
      "Pro Git · Working with remotes",
      "https://git-scm.com/book/en/v2/Git-Basics-Working-with-Remotes"
    ]
  },
  {
    "id": "pr",
    "title": [
      "Pull Request (PR) và code review",
      "Pull requests and code review"
    ],
    "concept": [
      "PR đề xuất tích hợp nhánh head vào base, cho phép xem diff, thảo luận, kiểm thử và review. Viết mục tiêu, cách tái hiện lỗi, thay đổi, kết quả test và rủi ro. PR mở không có nghĩa đã merge.",
      "A PR proposes integrating a head branch into a base and supports diffs, discussion, tests and reviews. Describe the goal, reproduction, changes, test results and risks. An open PR is not a merge."
    ],
    "example": "Title: Fix score denominator validation\nBase: main\nHead: feat/score-check\nChanges: reject total <= 0\nChecks: node --test score.test.mjs\nReview: pending\nMerge: wait for approval",
    "task": [
      "Mở PR nháp trong repo học tập; kiểm tra Files changed và kết quả Checks. Nếu test đỏ, sửa trên nhánh PR rồi chạy lại; không bỏ qua check bắt buộc.",
      "Open a draft PR in a practice repo; inspect Files changed and Checks. If a test fails, fix the PR branch and run it again; do not bypass required checks."
    ],
    "question": [
      "CI thất bại sau khi tạo PR. Việc nên làm trước khi merge?",
      "CI fails after opening a PR. What should you do before merging?"
    ],
    "choices": [
      [
        "Bỏ qua lỗi",
        "Ignore the failure"
      ],
      [
        "Merge ngay vì đã có PR",
        "Merge because the PR exists"
      ],
      [
        "Đọc log, sửa lỗi, chạy lại test và review",
        "Read logs, fix, rerun tests and review"
      ]
    ],
    "correct": 2,
    "explanation": [
      "PR là bước kiểm soát rủi ro; kiểm thử và review phải đáp ứng tiêu chí đã đặt trước khi tích hợp.",
      "A PR is a risk-control step; tests and reviews must meet the agreed criteria before integration."
    ],
    "source": [
      "GitHub Docs · About pull requests",
      "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests"
    ]
  },
  {
    "id": "test",
    "title": [
      "Test và kiểm thử hồi quy",
      "Testing and regression tests"
    ],
    "concept": [
      "Unit test kiểm tra một đơn vị; integration test kiểm tra nhiều phần phối hợp; end-to-end test kiểm tra luồng người dùng. Regression test giữ lại tình huống từng gây lỗi. Tách đầu vào, kết quả kỳ vọng và kết quả thực tế.",
      "Unit tests check a unit, integration tests check interactions, and end-to-end tests check user flows. Regression tests preserve previously failing cases. Separate inputs, expected results and actual results."
    ],
    "example": "// score.test.mjs (Node.js)\nimport test from 'node:test';\nimport assert from 'node:assert/strict';\n\nfunction score(k, n) {\n  if (!Number.isInteger(k) || !Number.isInteger(n) || n <= 0 || k < 0 || k > n)\n    throw new RangeError('invalid counts');\n  return 100 * k / n;\n}\n\ntest('normal', () => assert.equal(score(3, 4), 75));\ntest('boundary', () => assert.equal(score(0, 4), 0));\ntest('regression', () => assert.throws(() => score(0, 0), RangeError));",
    "task": [
      "Lưu ví dụ thành score.test.mjs và chạy node --test score.test.mjs. Sau đó tạm bỏ điều kiện n <= 0 trong repo học tập để thấy test hồi quy thất bại, rồi khôi phục và chạy lại.",
      "Save the example as score.test.mjs and run node --test score.test.mjs. Temporarily remove the n <= 0 check in the practice repo to observe the regression failure, restore it and rerun."
    ],
    "question": [
      "Tại sao thêm ca score(0, 0)?",
      "Why include a score(0, 0) case?"
    ],
    "choices": [
      [
        "Để ngăn lỗi mẫu số 0 tái xuất hiện",
        "To prevent a zero-denominator regression"
      ],
      [
        "Để thay thế mọi kiểm thử khác",
        "To replace every other test"
      ],
      [
        "Để tự động merge PR",
        "To merge the PR automatically"
      ]
    ],
    "correct": 0,
    "explanation": [
      "Ca biên bảo vệ hợp đồng của hàm; test xanh không chứng minh phần mềm hoàn toàn không có lỗi.",
      "The edge case protects the function's contract; passing tests do not prove software is defect-free."
    ],
    "source": [
      "Node.js · Test runner",
      "https://nodejs.org/api/test.html"
    ]
  },
  {
    "id": "ci-cd",
    "title": [
      "CI/CD và pipeline",
      "CI/CD and pipelines"
    ],
    "concept": [
      "CI (Continuous Integration) kiểm tra thay đổi thường xuyên bằng build, lint và test tự động. Continuous Delivery giữ bản phần mềm có thể phát hành, còn Continuous Deployment tự phát hành các thay đổi vượt qua cổng kiểm tra. CI xanh không đồng nghĩa production đã đổi.",
      "CI (continuous integration) checks changes frequently with automated builds, lint and tests. Continuous delivery keeps software releasable, while continuous deployment automatically releases eligible changes through quality gates. Green CI does not imply production changed."
    ],
    "example": "# .github/workflows/ci.yml (practice repo)\nname: Practice CI\non: [pull_request]\npermissions:\n  contents: read\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: '22'\n      - run: node --test score.test.mjs",
    "task": [
      "Trong repo học tập, commit workflow cùng score.test.mjs rồi mở PR để kiểm tra Actions. Đây chỉ là CI (không có deploy). Thiết kế CD riêng với môi trường thử nghiệm, phê duyệt production, giám sát và khả năng rollback.",
      "In the practice repo, commit the workflow alongside score.test.mjs and open a PR to inspect Actions. This is CI only (no deployment). Design CD separately with a staging environment, production approval, monitoring and rollback."
    ],
    "question": [
      "Pipeline trên chạy thành công. Kết luận chính xác là gì?",
      "The pipeline above succeeds. What can you conclude?"
    ],
    "choices": [
      [
        "Production chắc chắn đã cập nhật",
        "Production has definitely updated"
      ],
      [
        "Các test đã chạy và thành công; chưa có bước deploy",
        "The tests ran and passed; there is no deployment step"
      ],
      [
        "Mọi lỗi đã được loại bỏ",
        "Every defect has been eliminated"
      ]
    ],
    "correct": 1,
    "explanation": [
      "Workflow chỉ có job kiểm thử, không có triển khai. Cần chính sách phát hành và bước CD riêng.",
      "The workflow contains only a test job, no deployment. A separate release policy and CD steps are required."
    ],
    "source": [
      "GitHub Docs · Understanding GitHub Actions",
      "https://docs.github.com/en/actions/about-github-actions/understanding-github-actions"
    ]
  }
];
