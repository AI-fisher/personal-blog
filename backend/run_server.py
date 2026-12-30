import os
from pathlib import Path

import uvicorn

HOST = os.environ.get("UVICORN_HOST", "127.0.0.1")
PORT = int(os.environ.get("UVICORN_PORT", "8000"))

if __name__ == "__main__":
    os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
    project_root = Path(__file__).resolve().parent

    is_debug = os.environ.get("DJANGO_DEBUG") == "1"
    reload = is_debug
    reload_dirs = [str(project_root)] if is_debug else None
    # SQLite 在多进程写入时容易锁库，默认使用单 worker
    workers = None if is_debug else int(os.environ.get("UVICORN_WORKERS", "1"))

    uvicorn.run(
        "config.asgi:application",
        host=HOST,
        port=PORT,
        lifespan="off",
        reload=reload,
        reload_dirs=reload_dirs,
        workers=workers,
    )
