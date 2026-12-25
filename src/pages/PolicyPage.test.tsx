import { fireEvent, screen, waitFor } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import type { BackupFile } from "../lib/backup.ts";
import { getData, setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { PolicyPage } from "./PolicyPage.tsx";

const EXPORTED_AT = "2026-12-22T10:00:00.000Z";

function backupOf(data: Record<string, string>): BackupFile {
  return { app: "ban-toan", kind: "backup", version: 1, exportedAt: EXPORTED_AT, data };
}

function backupFile(backup: BackupFile, name = "backup.json"): File {
  return new File([JSON.stringify(backup)], name, { type: "application/json" });
}

function stubDownload() {
  if (typeof URL.createObjectURL !== "function") {
    Object.defineProperty(URL, "createObjectURL", { value: () => "", configurable: true, writable: true });
  }
  if (typeof URL.revokeObjectURL !== "function") {
    Object.defineProperty(URL, "revokeObjectURL", { value: () => undefined, configurable: true, writable: true });
  }
  const create = vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:backup");
  const revoke = vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => undefined);
  const clicked: { download: string; href: string }[] = [];
  vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (this: HTMLAnchorElement) {
    clicked.push({ download: this.download, href: this.href });
  });
  return { create, revoke, clicked };
}

function readBlob(blob: Blob): Promise<string> {
  if (typeof blob.text === "function") return blob.text();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsText(blob);
  });
}

test("explains the scope of data clearing and asks before clearing browser data", () => {
  setLang("vi");
  localStorage.setItem("ban-toan-progress", "saved");
  sessionStorage.setItem("ban-toan-chat", "saved");
  vi.stubGlobal("confirm", vi.fn(() => false));
  renderAt("/chinh-sach", <PolicyPage />);

  expect(screen.getByRole("heading", { name: "2. Bảo vệ thông tin trên thiết bị" })).toBeInTheDocument();
  expect(screen.getByText(/không xóa bản sao bài luyện đã đồng bộ lên máy chủ/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Xóa dữ liệu trên thiết bị này" }));

  expect(window.confirm).toHaveBeenCalledOnce();
  expect(localStorage.getItem("ban-toan-progress")).toBe("saved");
  expect(sessionStorage.getItem("ban-toan-chat")).toBe("saved");
});

test("opens backup from Settings in the active language and puts keyboard focus at the controls", () => {
  renderAt("/en/chinh-sach", <PolicyPage />);
  fireEvent.click(screen.getByRole("button", { name: "Settings" }));
  const jump = screen.getByRole("link", { name: "Backup and restore" });
  expect(jump).toHaveAttribute("href", "/en/chinh-sach?section=backup");
  fireEvent.click(jump);
  expect(screen.getByRole("heading", { name: "Back up and restore study data" })).toHaveFocus();
  expect(screen.queryByRole("group", { name: "Settings" })).not.toBeInTheDocument();
});

test("deep link and invalid progress do not trigger writes, confirmation or reload", async () => {
  vi.stubGlobal("confirm", vi.fn(() => true));
  const onReload = vi.fn();
  localStorage.setItem("ban-toan", '{"v":1,"notes":{"a":"saved"}}');
  renderAt("/chinh-sach?section=backup", <PolicyPage onReload={onReload} />);
  expect(screen.getByRole("heading", { name: "Sao lưu và khôi phục dữ liệu học tập" })).toHaveFocus();
  const input = screen.getByLabelText(/Khôi phục từ tệp/);
  fireEvent.change(input, { target: { files: [backupFile(backupOf({ "ban-toan": '{"v":1,"notes":[]}' }))] } });
  expect(await screen.findByRole("alert")).toHaveTextContent("dữ liệu không hợp lệ");
  expect(input.getAttribute("aria-describedby")).toContain("p-backup-status");
  expect(window.confirm).not.toHaveBeenCalled();
  expect(localStorage.getItem("ban-toan")).toContain("saved");
  expect(onReload).not.toHaveBeenCalled();
});

test("shows the privacy controls and backup notes in English", () => {
  setLang("en");
  renderAt("/en/chinh-sach", <PolicyPage />);

  expect(screen.getByRole("heading", { name: "2. Protecting information on your device" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Clear data on this device" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Back up and restore study data" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Download backup (.json)" })).toBeInTheDocument();
  expect(screen.getByLabelText(/Restore from file/)).toBeInTheDocument();
  expect(screen.getByText(/plain, unencrypted JSON/)).toBeInTheDocument();
  expect(screen.getByText(/does not contain the Premium key/)).toBeInTheDocument();
});

test("downloads a plain JSON backup of study data without secrets and revokes its URL on close", async () => {
  setLang("vi");
  localStorage.setItem("ban-toan", '{"v":1,"lang":"vi"}');
  localStorage.setItem("ban-toan.recall.v1", "[]");
  localStorage.setItem("ban-toan-license", "BT-SECRET");
  localStorage.setItem("ban-toan-device", "device-id");
  localStorage.setItem("ban-toan-parent", '{"pin":"hash"}');
  localStorage.setItem("ban-toan-aff-owner", "owner");
  localStorage.setItem("other-site", "foreign");
  const { create, revoke, clicked } = stubDownload();
  const view = renderAt("/chinh-sach", <PolicyPage />);

  fireEvent.click(screen.getByRole("button", { name: "Tải bản sao lưu (.json)" }));

  const status = await screen.findByRole("status");
  expect(status).toHaveTextContent("Đã tạo bản sao lưu gồm 2 mục. Tệp JSON không được mã hóa. Hãy giữ tệp ở nơi riêng tư.");
  expect(clicked).toHaveLength(1);
  expect(clicked[0]!.download).toMatch(/^ban-toan-sao-luu-\d{4}-\d{2}-\d{2}\.json$/);
  expect(clicked[0]!.href).toBe("blob:backup");

  const blob = create.mock.calls[0]![0] as Blob;
  expect(blob.type).toContain("application/json");
  const text = await readBlob(blob);
  const parsed = JSON.parse(text) as BackupFile;
  expect(parsed).toMatchObject({
    app: "ban-toan",
    kind: "backup",
    version: 1,
    data: { "ban-toan": '{"v":1,"lang":"vi"}', "ban-toan.recall.v1": "[]" },
  });
  expect(text).not.toContain("BT-SECRET");
  expect(text).not.toContain("device-id");
  expect(text).not.toContain('"pin"');
  expect(text).not.toContain("owner");
  expect(text).not.toContain("foreign");

  view.unmount();
  expect(revoke).toHaveBeenCalledWith("blob:backup");
});

test("explains when there is no study data to back up", () => {
  setLang("vi");
  localStorage.setItem("ban-toan-license", "BT-SECRET");
  localStorage.setItem("other-site", "foreign");
  const { create } = stubDownload();
  renderAt("/chinh-sach", <PolicyPage />);

  fireEvent.click(screen.getByRole("button", { name: "Tải bản sao lưu (.json)" }));

  expect(screen.getByRole("status")).toHaveTextContent("Chưa có dữ liệu học tập để sao lưu trên thiết bị này.");
  expect(create).not.toHaveBeenCalled();
});

test("restores study data from a file after confirmation and preserves secrets", async () => {
  setLang("vi");
  localStorage.setItem("ban-toan", JSON.stringify({ ...getData(), theme: "day" }));
  localStorage.setItem("bt-notes-pad", "old");
  localStorage.setItem("ban-toan-license", "BT-SECRET");
  localStorage.setItem("ban-toan-parent", '{"pin":"hash"}');
  localStorage.setItem("other-site", "foreign");
  const confirm = vi.fn((_message: string) => true);
  vi.stubGlobal("confirm", confirm);
  const onReload = vi.fn();
  const backup = backupOf({
    "ban-toan": JSON.stringify({ ...getData(), theme: "night" }),
    "ban-toan.recall.v1": "[]",
    "bt-text-size": "large",
    "ban-toan-chat": "[]",
  });
  renderAt("/chinh-sach", <PolicyPage onReload={onReload} />);

  fireEvent.change(screen.getByLabelText(/Khôi phục từ tệp/), { target: { files: [backupFile(backup)] } });

  await waitFor(() => expect(onReload).toHaveBeenCalledOnce());
  expect(confirm).toHaveBeenCalledOnce();
  expect(confirm.mock.calls[0]![0]).toContain("Không thể hoàn tác");
  expect(localStorage.getItem("bt-notes-pad")).toBeNull();
  expect(localStorage.getItem("ban-toan.recall.v1")).toBe("[]");
  expect(localStorage.getItem("ban-toan-chat")).toBe("[]");
  expect(localStorage.getItem("ban-toan-license")).toBe("BT-SECRET");
  expect(localStorage.getItem("ban-toan-parent")).toBe('{"pin":"hash"}');
  expect(localStorage.getItem("other-site")).toBe("foreign");
  expect(getData().theme).toBe("night");
  expect(document.documentElement.dataset.textSize).toBe("large");
  expect(screen.getByRole("status")).toHaveTextContent("Đã khôi phục 4 mục và xóa 1 mục cũ. Đang tải lại trang…");
});

test("cancels restore without changing current data", async () => {
  setLang("vi");
  localStorage.setItem("ban-toan", "current");
  vi.stubGlobal("confirm", vi.fn(() => false));
  const onReload = vi.fn();
  renderAt("/chinh-sach", <PolicyPage onReload={onReload} />);

  fireEvent.change(screen.getByLabelText(/Khôi phục từ tệp/), {
    target: { files: [backupFile(backupOf({ "ban-toan": '{"v":1}' }))] },
  });

  expect(await screen.findByRole("status")).toHaveTextContent("Đã hủy khôi phục. Dữ liệu hiện tại không thay đổi.");
  expect(localStorage.getItem("ban-toan")).toBe("current");
  expect(onReload).not.toHaveBeenCalled();
});

test("rejects invalid files and backups that try to carry secrets or foreign data", async () => {
  setLang("vi");
  localStorage.setItem("ban-toan", "current");
  localStorage.setItem("ban-toan-license", "BT-SECRET");
  const confirm = vi.fn(() => true);
  vi.stubGlobal("confirm", confirm);
  const onReload = vi.fn();
  renderAt("/chinh-sach", <PolicyPage onReload={onReload} />);
  const input = screen.getByLabelText(/Khôi phục từ tệp/);

  fireEvent.change(input, {
    target: { files: [backupFile(backupOf({ "ban-toan": "evil", "ban-toan-license": "evil" }))] },
  });
  expect(await screen.findByRole("alert")).toHaveTextContent("Bản sao lưu bị thiếu hoặc chứa dữ liệu không hợp lệ.");
  expect(confirm).not.toHaveBeenCalled();
  expect(localStorage.getItem("ban-toan")).toBe("current");
  expect(localStorage.getItem("ban-toan-license")).toBe("BT-SECRET");

  fireEvent.change(input, { target: { files: [backupFile(backupOf({ "other-site": "x" }))] } });
  expect(await screen.findByRole("alert")).toHaveTextContent("Bản sao lưu bị thiếu hoặc chứa dữ liệu không hợp lệ.");

  fireEvent.change(input, { target: { files: [new File(["not json"], "bad.json")] } });
  expect(await screen.findByRole("alert")).toHaveTextContent("Tệp không phải JSON hợp lệ.");
  expect(localStorage.getItem("ban-toan")).toBe("current");
  expect(localStorage.getItem("ban-toan-license")).toBe("BT-SECRET");
  expect(onReload).not.toHaveBeenCalled();
});

test("warns if restoring the old values also fails", async () => {
  localStorage.setItem("bt-notes-pad", "temporary note");
  vi.stubGlobal("confirm", vi.fn(() => true));
  const onReload = vi.fn();
  renderAt("/chinh-sach", <PolicyPage onReload={onReload} />);
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new DOMException("full", "QuotaExceededError"); });
  fireEvent.change(screen.getByLabelText(/Khôi phục từ tệp/), {
    target: { files: [backupFile(backupOf({ "ban-toan": '{"v":1}' }))] },
  });
  expect(await screen.findByRole("alert")).toHaveTextContent("không thể khôi phục đầy đủ dữ liệu cũ");
  expect(onReload).not.toHaveBeenCalled();
});

test("keeps old data and explains a storage write failure during restore", async () => {
  setLang("vi");
  localStorage.setItem("ban-toan", "current");
  localStorage.setItem("ban-toan-license", "BT-SECRET");
  vi.stubGlobal("confirm", vi.fn(() => true));
  const onReload = vi.fn();
  renderAt("/chinh-sach", <PolicyPage onReload={onReload} />);
  const input = screen.getByLabelText(/Khôi phục từ tệp/);

  const originalSet = Storage.prototype.setItem;
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(function (this: Storage, key: string, value: string) {
    if (key === "bt-notes-pad") throw new DOMException("full", "QuotaExceededError");
    originalSet.call(this, key, value);
  });

  fireEvent.change(input, {
    target: { files: [backupFile(backupOf({ "ban-toan": '{"v":1}', "bt-notes-pad": "x" }))] },
  });

  expect(await screen.findByRole("alert")).toHaveTextContent("Không thể ghi bản sao lưu vào trình duyệt");
  expect(localStorage.getItem("ban-toan")).toBe("current");
  expect(localStorage.getItem("bt-notes-pad")).toBeNull();
  expect(localStorage.getItem("ban-toan-license")).toBe("BT-SECRET");
  expect(onReload).not.toHaveBeenCalled();
});

test("My data lists what this device holds and can stop the shared-drill backup", () => {
  setLang("vi");
  localStorage.setItem("ban-toan-misses", "[1,2]");
  localStorage.setItem("ban-toan-license", "KEY");
  renderAt("/chinh-sach", <PolicyPage />);

  expect(screen.getByRole("heading", { name: "Dữ liệu của tôi" })).toBeInTheDocument();
  expect(screen.getByRole("rowheader", { name: /Tiến độ và bài làm/ })).toBeInTheDocument();
  expect(screen.getByRole("rowheader", { name: /Premium và giới thiệu/ })).toBeInTheDocument();
  expect(screen.queryByRole("rowheader", { name: /Trò chuyện với gia sư/ })).not.toBeInTheDocument();
  expect(screen.queryByText("KEY")).not.toBeInTheDocument();

  const sync = screen.getByRole("checkbox", { name: /Sao lưu lựa chọn ở Đề luyện chung/ });
  expect(sync).toBeChecked();
  fireEvent.click(sync);
  expect(sync).not.toBeChecked();
  expect(localStorage.getItem("bt-drill-sync")).toBe("off");
  expect(screen.getByText(/Đã tắt trên máy này/)).toBeInTheDocument();
  fireEvent.click(sync);
  expect(localStorage.getItem("bt-drill-sync")).toBeNull();
});

test("states the rights under the personal data law and how long each request takes", () => {
  setLang("vi");
  renderAt("/chinh-sach", <PolicyPage />);
  expect(screen.getByRole("heading", { name: "7. Quyền của bạn với dữ liệu cá nhân" })).toBeInTheDocument();
  expect(screen.getByText(/Luật số 91\/2025\/QH15/)).toBeInTheDocument();
  expect(screen.getByText(/xóa trong 20 ngày/)).toBeInTheDocument();
  expect(screen.getByText(/trẻ từ đủ 7 tuổi/)).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "8. Liên hệ" })).toBeInTheDocument();
});
