"""Build local Grok Bot source kits from pinned Kuudo skills. No network required."""

import io
import re
import subprocess
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

BOTS = Path(__file__).resolve().parent
ROOT = BOTS.parent
OUTPUT = ROOT / ".tmp" / "grok-bots"


def build(bot: Path) -> None:
    readme = (bot / "README.md").read_text()
    rules = (bot / "instructions.md").read_text()
    revision = re.search(r"Source revision `([a-f0-9]{40})`", readme)
    deps = dict(re.findall(r"^- \[([a-z0-9-]+) v([\d.]+)\]\(../../skills/\1/SKILL.md\)", readme, re.M))
    if not revision or not {bot.name, "using-kuudo"} <= deps.keys():
        raise ValueError(f"{bot.name}: missing revision or skill dependency")
    if bot.name.startswith("amazon-ads-") and "amazon-ads-accounts" not in deps:
        raise ValueError(f"{bot.name}: missing account recovery skill")
    if not rules.strip() or len(rules) > 1000 or len(readme.splitlines()[2]) > 220:
        raise ValueError(f"{bot.name}: check instructions and summary length")

    source = subprocess.check_output(
        ["git", "archive", "--format=zip", revision[1], "LICENSE.md", "NOTICE",
         *(f"skills/{name}" for name in deps)], cwd=ROOT
    )
    files = {}
    with ZipFile(io.BytesIO(source)) as archive:
        for name, version in deps.items():
            skill = archive.read(f"skills/{name}/SKILL.md").decode()
            if f'  version: "{version}"' not in skill.split("---", 2)[1]:
                raise ValueError(f"{bot.name}: check version for {name}")
            archive.getinfo(f"skills/{name}/LICENSE.txt")
        for path in archive.namelist():
            if re.fullmatch(r"LICENSE.md|NOTICE|skills/[^/]+/(SKILL.md|LICENSE.txt|(assets|references|scripts)/.+)", path):
                if not path.endswith(("/", ".gitkeep")):
                    files[path] = archive.read(path)

    for doc in ("README.md", "instructions.md", "review.md"):
        files[f"bot-templates/{bot.name}/{doc}"] = (bot / doc).read_bytes()
    guide = (BOTS / "README.md").read_text()
    setup = guide[guide.index("## Setup"):guide.index("## Maintenance")]
    setup = re.sub(r"2\. From a trusted checkout.*?Review the included", "2. Review the included", setup)
    files["bot-templates/README.md"] = (
        f"# [Open your bot setup]({bot.name}/README.md)\n\n" + setup
    ).encode()
    files[f"bot-templates/{bot.name}/README.md"] = readme.replace(
        "[local builder](../build.py)", "local repository builder"
    ).encode()
    target = OUTPUT / f"{bot.name}.zip"
    with ZipFile(target, "w", ZIP_DEFLATED) as kit:
        for path, data in files.items():
            kit.writestr(path, data)
    with ZipFile(target) as kit:
        if kit.testzip():
            raise ValueError(f"Invalid archive {target}")
    print(target.relative_to(ROOT))


if __name__ == "__main__":
    OUTPUT.mkdir(parents=True, exist_ok=True)
    for readme in sorted(BOTS.glob("*/README.md")):
        build(readme.parent)
