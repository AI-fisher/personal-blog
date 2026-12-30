import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent


def load_env() -> None:
    """从 backend/.env 加载环境变量（不覆盖进程已有的环境变量）。"""
    env_file = BASE_DIR / ".env"
    if not env_file.is_file():
        return
    for raw_line in env_file.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        key = key.strip()
        value = value.strip().strip("'\"")
        if key:
            os.environ.setdefault(key, value)


def get_svc_env() -> str:
    return os.environ.get("SVC_ENV", "DEV").upper()


def is_dev() -> bool:
    return get_svc_env() == "DEV"
