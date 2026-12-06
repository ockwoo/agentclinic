"""CHANGELOG.md에 아직 기록하지 않은 커밋을 날짜별로 출력한다.

저장소 안 어디서든 실행할 수 있다:
    python .claude/skills/changelog/scripts/pending_commits.py

- CHANGELOG.md의 `<!-- changelog:last-commit <해시> -->` 표시 이후의 커밋만 본다.
  표시가 없으면(첫 실행) 전체 기록을 본다.
- 머지 커밋과 CHANGELOG.md만 바꾼 커밋(이전 갱신 커밋)은 제외한다.
- 표시한 커밋이 현재 히스토리에 없으면(리베이스, 스쿼시 머지 등) 전체 기록을 보여 주고,
  CHANGELOG.md에 해시가 이미 적힌 커밋에 [기록됨]을 붙인다.
"""

import re
import subprocess
import sys
from pathlib import Path

CHANGELOG = "CHANGELOG.md"
MARKER = re.compile(r"<!--\s*changelog:last-commit\s+([0-9a-f]{7,40})\s*-->")
# 변경 내용과 무관한 커밋 트레일러(공동 작성자, 서명)
TRAILER = re.compile(r"^(co-authored-by|signed-off-by):", re.IGNORECASE)


def git(*args: str, check: bool = True) -> subprocess.CompletedProcess[str]:
    return subprocess.run(
        ["git", "-c", "core.quotepath=off", *args],
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
        check=check,
    )


def main() -> None:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

    root = Path(git("rev-parse", "--show-toplevel").stdout.strip())
    changelog_path = root / CHANGELOG
    changelog = changelog_path.read_text(encoding="utf-8") if changelog_path.exists() else None

    head = git("rev-parse", "HEAD").stdout.strip()
    marker_match = MARKER.search(changelog) if changelog else None
    marker = marker_match.group(1) if marker_match else None

    rev_range = ["HEAD"]
    if changelog is None:
        status = "CHANGELOG.md 없음 — 첫 실행, 전체 커밋 기록을 봄"
    elif marker is None:
        status = "CHANGELOG.md는 있지만 last-commit 표시가 없음 — 전체 커밋을 보고 이미 적힌 내용과 겹치지 않게 할 것"
    elif git("merge-base", "--is-ancestor", marker, "HEAD", check=False).returncode == 0:
        status = f"정상 — {marker[:7]} 이후 커밋만 봄"
        rev_range = [f"{marker}..HEAD"]
    else:
        status = (
            f"표시한 커밋 {marker[:7]}이(가) 현재 히스토리에 없음 (리베이스·스쿼시 머지 등) — "
            "전체 커밋을 보여 주니 [기록됨] 표시와 기존 항목 내용을 보고 중복을 거를 것"
        )

    # 커밋마다 \x1e로 시작하고, 필드는 \x1f로 구분. 마지막 \x1f 뒤에는 --name-only의 파일 목록이 온다.
    log = git(
        "log",
        "--no-merges",
        "--reverse",
        "--date=short",
        "--name-only",
        "--format=%x1e%H%x1f%h%x1f%ad%x1f%s%x1f%b%x1f",
        *rev_range,
    ).stdout

    by_date: dict[str, list[str]] = {}
    skipped: list[str] = []
    for record in log.split("\x1e")[1:]:
        full, short, date, subject, body, files_text = record.split("\x1f")
        files = [line for line in files_text.splitlines() if line.strip()]

        if files == [CHANGELOG]:
            skipped.append(f"{short} {subject}")
            continue

        recorded = changelog is not None and short in changelog
        lines = [f"- {short} {subject}{'  [기록됨]' if recorded else ''}"]
        body_lines = [line for line in body.splitlines() if not TRAILER.match(line.strip())]
        lines += [f"    {line}" for line in "\n".join(body_lines).strip().splitlines()]
        lines.append(f"    files: {', '.join(files) if files else '(없음)'}")
        by_date.setdefault(date, []).append("\n".join(lines))

    dirty = git("status", "--porcelain").stdout.strip()

    print(f"상태: {status}")
    print(f"새 last-commit 값(HEAD): {head}")
    print(f"커밋하지 않은 변경: {'있음 — 이 변경은 기록되지 않음' if dirty else '없음'}")
    if skipped:
        print(f"제외한 CHANGELOG 갱신 커밋: {', '.join(skipped)}")
    print()

    if not by_date:
        print("기록할 새 커밋 없음")
        return

    # 출력은 오래된 날짜부터. CHANGELOG에는 최신 날짜가 위로 가게 쓸 것.
    for date in sorted(by_date):
        print(f"## {date}")
        print("\n".join(by_date[date]))
        print()


if __name__ == "__main__":
    main()
