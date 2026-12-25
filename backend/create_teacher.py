import argparse
from getpass import getpass

from sqlalchemy import create_engine, select
from sqlalchemy.orm import Session

from config import Settings
from main import passwords
from models import Teacher


def main():
    parser = argparse.ArgumentParser(description="Create a Palash AI teacher account.")
    parser.add_argument("--email", required=True)
    parser.add_argument("--name", required=True)
    args = parser.parse_args()
    email = args.email.strip().casefold()
    name = args.name.strip()
    if not name or len(name) > 120 or "@" not in email or len(email) > 254:
        parser.error("Enter a valid teacher name and email.")
    password = getpass("Teacher password (at least 12 characters): ")
    if len(password) < 12 or len(password) > 256 or password != getpass("Repeat password: "):
        parser.error("The password must match and contain 12–256 characters.")
    engine = create_engine(Settings().postgres_url(), hide_parameters=True)
    with Session(engine) as db:
        if db.scalar(select(Teacher.id).where(Teacher.email == email)):
            parser.error("A teacher with that email already exists.")
        db.add(Teacher(email=email, name=name, password_hash=passwords.hash(password)))
        db.commit()
    print("Teacher account created.")


if __name__ == "__main__":
    main()
