import os
from pathlib import Path

import uvicorn

from config.env import is_dev, load_env

load_env()

HOST = os.environ.get("UVICORN_HOST", "127.0.0.1")
PORT = int(os.environ.get("UVICORN_PORT", "8000"))

if __name__ == "__main__":
    os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
    project_root = Path(__file__).resolve().parent

    dev_mode = is_dev()
    reload = dev_mode
    reload_dirs = [str(project_root)] if dev_mode else None
    # SQLite 在多进程写入时容易锁库，默认使用单 worker
    workers = None if dev_mode else int(os.environ.get("UVICORN_WORKERS", "1"))

    uvicorn.run(
        "config.asgi:application",
        host=HOST,
        port=PORT,
        lifespan="off",
        reload=reload,
        reload_dirs=reload_dirs,
        workers=workers,
    )
