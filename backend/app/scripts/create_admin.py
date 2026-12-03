"""
Provision or reset the single Vistarix admin user account.

Usage (from `backend/`):
    python -m app.scripts.create_admin
    python -m app.scripts.create_admin --email admin@example.com --password "..."
"""

from __future__ import annotations

import argparse
import asyncio
import sys
from datetime import UTC, datetime
from getpass import getpass

from app.core.security import hash_password
from app.core.settings import get_settings
from app.db.mongo import close_db, init_db
from app.models.admin import Admin


async def provision_admin(email: str, password: str) -> str:
    """Create or reset password for the single admin account."""
    normalized_email = email.strip().lower()
    if "@" not in normalized_email:
        raise ValueError("Please provide a valid email address.")
    if len(password) < 12:
        raise ValueError("Password must be at least 12 characters long.")

    settings = get_settings()
    await init_db(settings)
    try:
        now = datetime.now(UTC)
        existing_same = await Admin.find_one(Admin.email == normalized_email)
        if existing_same is not None:
            existing_same.password_hash = hash_password(password)
            existing_same.failed_login_attempts = 0
            existing_same.locked_until = None
            existing_same.updated_at = now
            await existing_same.save()
            return f"Updated password for admin account {normalized_email}."

        other_admins = await Admin.find_all().to_list()
        if other_admins:
            # Maintain single-admin invariant by replacing the sole admin record
            sole_admin = other_admins[0]
            sole_admin.email = normalized_email
            sole_admin.password_hash = hash_password(password)
            sole_admin.failed_login_attempts = 0
            sole_admin.locked_until = None
            sole_admin.updated_at = now
            await sole_admin.save()
            return f"Updated single admin account to {normalized_email}."

        admin = Admin(
            email=normalized_email,
            password_hash=hash_password(password),
            created_at=now,
            updated_at=now,
        )
        await admin.insert()
        return f"Created admin account {normalized_email}."
    finally:
        await close_db()


def main() -> int:
    """CLI entrypoint prompting interactively unless flags are provided."""
    parser = argparse.ArgumentParser(description="Create or reset the VCS admin user.")
    parser.add_argument("--email", help="Admin email address")
    parser.add_argument("--password", help="Admin password (min 12 characters)")
    args = parser.parse_args()

    email = args.email or input("Admin email: ").strip()
    if args.password:
        password = args.password
    else:
        password = getpass("Password (min 12 chars): ")
        confirm = getpass("Confirm password: ")
        if password != confirm:
            print("Passwords do not match.", file=sys.stderr)
            return 1

    try:
        message = asyncio.run(provision_admin(email, password))
    except ValueError as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 1

    print(message)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
