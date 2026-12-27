import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { setLang } from "../lib/store.ts";
import { fakeServer, renderAt } from "../test/render.tsx";
import { ChatPanel } from "./ChatPanel.tsx";

vi.hoisted(() => vi.stubEnv("VITE_TUTOR_ONLINE", "true"));
beforeEach(() => setLang("en"));

function question() {
  return screen.getByRole("textbox", { name: "Math question" });
}

describe("ChatPanel", () => {
  test("loads an editable word problem without submitting it", async () => {
    const user = userEvent.setup();
    const server = fakeServer({});
    renderAt("/", <ChatPanel onClose={() => undefined} />);
    await user.click(screen.getByText("Examples and quick questions"));
    await user.selectOptions(screen.getByLabelText(/Word problems/), "Packing");
    expect(question()).toHaveValue("Pack 125 fruits into boxes holding at most 12 fruits each. What is the minimum number of boxes?");
    expect(server.sent("POST /api/chat")).toHaveLength(0);
  });
  test("previews a guided example before sending and identifies the built-in reply", async () => {
    const user = userEvent.setup();
    const server = fakeServer({ "POST /api/chat": () => ({ body: { reply: "What is x?", mode: "math" } }) });
    renderAt("/", <ChatPanel onClose={() => undefined} />);
    await user.click(screen.getByText("Personal tutor · choose how to learn"));
    await user.selectOptions(screen.getByLabelText("Learning activity"), "guide");
    await user.click(screen.getByText("Examples and quick questions"));
    await user.click(screen.getByRole("button", { name: "3x − 7 = 8" }));
    expect(question()).toHaveValue("3x − 7 = 8");
    expect(server.sent("POST /api/chat")).toHaveLength(0);
    await user.click(screen.getByRole("button", { name: "Send" }));
    await screen.findByText("What is x?");
    expect(screen.getByText(/AI unavailable/)).toBeInTheDocument();
    expect(server.sent("POST /api/chat")[0]).toMatchObject({ activity: "guide", language: "en", mode: "hint" });
  });

  test("sends personal learning choices with the question", async () => {
    const user = userEvent.setup();
    const server = fakeServer({ "POST /api/chat": () => ({ body: { reply: "Try this diagnostic question." } }) });
    renderAt("/", <ChatPanel onClose={() => undefined} />);
    await user.click(screen.getByText("Personal tutor · choose how to learn"));
    await user.selectOptions(screen.getByLabelText("Learning activity"), "assess");
    await user.selectOptions(screen.getByLabelText("Grade"), "6");
    await user.selectOptions(screen.getByLabelText("Goal"), "exam");
    await user.selectOptions(screen.getByLabelText("Minutes per session"), "15");
    await user.selectOptions(screen.getByLabelText("Explanation style"), "example");
    await user.type(question(), "Fractions{Enter}");
    await screen.findByText("Try this diagnostic question.");
    const sent=server.sent("POST /api/chat")[0];
    expect(sent).toMatchObject({ activity: "assess", learner: { grade: 6, goal: "exam", minutes: 15, style: "example" }, mode: "hint" });
    expect(sent).not.toHaveProperty("learner.tracks");
  });

  test("sends a question as a hint request and shows the reply with the quota left", async () => {
    const user = userEvent.setup();
    const server = fakeServer({
      "POST /api/chat": () => ({ body: { reply: "Think about the power rule.", remaining: 7, limit: 8, premium: false } }),
    });
    renderAt("/", <ChatPanel onClose={() => undefined} />);

    await user.type(question(), "Derivative of x^3?");
    await user.click(screen.getByRole("button", { name: "Send" }));

    expect(await screen.findByText("Think about the power rule.")).toBeInTheDocument();
    expect(screen.getByText("Derivative of x^3?")).toBeInTheDocument();
    expect(screen.getByText(/7 free questions left today/)).toBeInTheDocument();
    expect(question()).toHaveValue("");
    expect(server.sent("POST /api/chat")[0]).toMatchObject({
      mode: "hint",
      messages: [{ role: "user", content: "Derivative of x^3?" }],
    });
  });

  test("keeps free users on hints and points them to Premium for full solutions", async () => {
    const user = userEvent.setup();
    fakeServer({});
    renderAt("/", <ChatPanel onClose={() => undefined} />);

    await user.click(screen.getByRole("radio", { name: /Full solution/ }));

    expect(screen.getByRole("status")).toHaveTextContent("Full solutions, checking work and problem photos are Premium.");
    expect(screen.getByRole("radio", { name: /Hints/ })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("radio", { name: /Full solution/ })).toHaveAttribute("aria-checked", "false");
  });

  test("offers Premium once the free questions for the day are used", async () => {
    const user = userEvent.setup();
    fakeServer({
      "POST /api/chat": () => ({ body: { message: "No questions left today.", remaining: 0, limit: 8, premium: false } }),
    });
    renderAt("/", <ChatPanel onClose={() => undefined} />);

    await user.type(question(), "One more?{Enter}");

    expect(await screen.findByText(/Your 8 free questions for today are used/)).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("No questions left today.");
    expect(screen.getAllByRole("link", { name: "See Premium" })[0]).toHaveAttribute("href", "/nang-cap");
  });

  test("tells the learner to retry when the tutor cannot be reached", async () => {
    const user = userEvent.setup();
    fakeServer({ "POST /api/chat": () => new TypeError("Failed to fetch") });
    renderAt("/", <ChatPanel onClose={() => undefined} />);

    await user.type(question(), "Hello?");
    await user.click(screen.getByRole("button", { name: "Send" }));

    expect(await screen.findByRole("status")).toHaveTextContent("The tutor did not connect. Try again.");
    expect(question()).toHaveValue("Hello?");
    expect(screen.queryByText("Typing…")).not.toBeInTheDocument();
  });

  test("closes on Escape", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    fakeServer({});
    renderAt("/", <ChatPanel onClose={onClose} />);

    await user.keyboard("{Escape}");

    expect(onClose).toHaveBeenCalledOnce();
  });

  test("keeps the conversation after the panel is reopened", async () => {
    const user = userEvent.setup();
    fakeServer({ "POST /api/chat": () => ({ body: { reply: "Use the vertex formula." } }) });
    const first = renderAt("/", <ChatPanel onClose={() => undefined} />);
    await user.type(question(), "Vertex?{Enter}");
    await screen.findByText("Use the vertex formula.");
    first.unmount();

    renderAt("/", <ChatPanel onClose={() => undefined} />);

    expect(screen.getByText("Vertex?")).toBeInTheDocument();
    expect(screen.getByText("Use the vertex formula.")).toBeInTheDocument();
  });
  test("greets with starter questions and explains the chosen answer style", async () => {
    const user = userEvent.setup();
    fakeServer({});
    renderAt("/", <ChatPanel onClose={() => undefined} />);
    expect(screen.getByText("Hi, I'm the Bàn Toán tutor.")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Try: What is a fraction?" }));
    expect(question()).toHaveValue("What is a fraction?");
    expect(screen.getByText(/one step at a time/)).toBeInTheDocument();
  });

  test("reveals a worked solution one step at a time", async () => {
    const user = userEvent.setup();
    fakeServer({ "POST /api/chat": () => ({ body: { reply: "Solve it.\n1. Move 3 across.\n2. Divide by 2.\n3. x = 4." } }) });
    renderAt("/", <ChatPanel onClose={() => undefined} />);
    await user.type(question(), "2x + 3 = 11{Enter}");
    await screen.findByText("Solve it.");
    await user.click(screen.getByRole("button", { name: "Next step (0/3)" }));
    expect(screen.getByRole("button", { name: "Next step (1/3)" })).toBeInTheDocument();
    expect(screen.getByText("Move 3 across.")).toBeVisible();
  });
});

