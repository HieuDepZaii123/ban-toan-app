"""Đăng gia sư Bàn Toán lên Hugging Face. Chỉ chạy khi chủ dự án đã quyết định công khai.

Dùng trong sổ Colab (ô cuối) hoặc dòng lệnh:
    HF_TOKEN=... python upload_hf.py ban-toan-gia-su [--private]
Token do chính chủ tài khoản nhập; không ghi token vào tệp nào.
"""
import os, sys
from huggingface_hub import HfApi


def upload(token: str, name: str, private: bool = False, folder: str = "merged", adapter: str = "adapter") -> str:
    api = HfApi(token=token)
    user = api.whoami()["name"]
    repo_id = f"{user}/{name}"
    api.create_repo(repo_id, repo_type="model", private=private, exist_ok=True)
    api.upload_folder(repo_id=repo_id, folder_path=folder, commit_message="Gia sư Bàn Toán: mô hình đã gộp, GGUF, thẻ mô hình, kết quả chấm")
    if os.path.isdir(adapter):
        api.upload_folder(repo_id=repo_id, folder_path=adapter, path_in_repo="adapter", commit_message="Adapter LoRA")
    return f"https://huggingface.co/{repo_id}"


if __name__ == "__main__":
    token = os.environ.get("HF_TOKEN", "")
    if not token or len(sys.argv) < 2:
        sys.exit("Cần HF_TOKEN và tên kho, ví dụ: HF_TOKEN=... python upload_hf.py ban-toan-gia-su")
    print(upload(token, sys.argv[1], private="--private" in sys.argv))
