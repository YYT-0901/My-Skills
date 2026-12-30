"""生成标准 Spring Boot 单体工程，在同一个 Java 根包下按业务域划分模块。"""

import argparse
import re
import sys
from pathlib import Path


ASSETS = Path(__file__).resolve().parents[1] / "assets" / "project"
TOKEN = re.compile(r"@@([A-Z_]+)@@")
JAVA_WORDS = set("""
    abstract assert boolean break byte case catch char class const continue
    default do double else enum extends false final finally float for goto
    if implements import instanceof int interface long native new null package
    private protected public return short static strictfp super switch
    synchronized this throw throws transient true try void volatile while _
""".split())
DEVICE = re.compile(r"con|prn|aux|nul|com[1-9]|lpt[1-9]", re.IGNORECASE)


def package_path(package):
    parts = package.split(".")
    for part in parts:
        if (
            not re.fullmatch(r"[a-z][a-z0-9_]*", part)
            or part in JAVA_WORDS
            or DEVICE.fullmatch(part)
        ):
            raise ValueError(f"无效的 Java 包名或保留名称：{package}")
    return "/".join(parts)


def check_name(name):
    if not re.fullmatch(r"[a-z][a-z0-9]*(?:-[a-z0-9]+)*", name) or DEVICE.fullmatch(name):
        raise ValueError(f"名称须以小写字母开头，可包含数字和单个连字符：{name}")


def parameters(args):
    check_name(args.name)
    if not re.fullmatch(r"[a-z][a-z0-9_-]*(?:\.[a-z][a-z0-9_-]*)*", args.group):
        raise ValueError(f"无效的 Maven 组织标识：{args.group}")
    package = args.package or f"{args.group}.{args.name}".replace("-", "")
    if package.split(".")[0] == "java":
        raise ValueError("根包不能使用 Java 平台保留的 java 命名空间")
    domains = {}
    for item in args.modules.split(","):
        domain = item.strip()
        check_name(domain)
        segment = domain.replace("-", "")
        package_path(segment)
        if segment in domains:
            raise ValueError(f"业务模块重名或包名冲突：{domain}")
        domains[segment] = domain
    values = {
        "NAME": args.name,
        "GROUP": args.group,
        "JAVA": args.java,
        "PACKAGE": package,
        "PACKAGE_PATH": package_path(package),
        "DOMAINS": ", ".join(domains.values()),
        "DOMAIN_PATHS": "、".join(f"`modules/{segment}`" for segment in domains),
    }
    return values, domains


def render(values, domains):
    files = {}
    module_contexts = [
        dict(values, DOMAIN=domain, DOMAIN_PACKAGE=segment)
        for segment, domain in domains.items()
    ]
    for template in sorted(ASSETS.rglob("*.tpl")):
        path = template.relative_to(ASSETS).with_suffix("").as_posix()
        content = template.read_text(encoding="utf-8")
        contexts = module_contexts if "@@DOMAIN_PACKAGE@@" in path else [values]
        for context in contexts:
            name = TOKEN.sub(lambda m: context[m[1]], path)
            if name in files:
                raise ValueError(f"模板路径重复：{name}")
            files[name] = TOKEN.sub(lambda m: context[m[1]], content)
    source = f"src/main/java/{values['PACKAGE_PATH']}"
    required = {
        "pom.xml", "AGENTS.md", ".tasks/initialization.md",
        "src/main/resources/application.yml",
        f"{source}/Application.java",
        f"{source}/common/Result.java",
        f"src/test/java/{values['PACKAGE_PATH']}/ApplicationTests.java",
    }
    required.update(
        f"{source}/modules/{segment}/package-info.java" for segment in domains
    )
    if required - files.keys():
        raise ValueError(f"模板不完整：{sorted(required - files.keys())}")
    return files


def main():
    parser = argparse.ArgumentParser(
        description=__doc__, add_help=False, allow_abbrev=False, usage=argparse.SUPPRESS,
        epilog="用法：python %(prog)s 目标目录 --name 项目标识 [其他选项]",
    )
    options = parser.add_argument_group("项目参数")
    options.add_argument("-h", "--help", action="help", help="显示本说明")
    options.add_argument("target", type=Path, metavar="目标目录", help="新目录或空目录")
    options.add_argument("--name", required=True, metavar="项目", help="必填，例如 order-service")
    options.add_argument("--group", default="com.example", metavar="组织", help="默认 com.example")
    options.add_argument("--package", metavar="根包", help="默认拼接组织和项目并去除连字符")
    options.add_argument("--java", choices=("17", "21"), default="17", help="Java 版本，默认 17")
    options.add_argument("--modules", default="system", metavar="业务域", help="业务包用英文逗号分隔，默认 system")
    options.add_argument("--dry-run", action="store_true", help="仅列出将要创建的文件")
    args = parser.parse_args()
    try:
        target = args.target.expanduser().absolute()
        if target.is_symlink() or (hasattr(target, "is_junction") and target.is_junction()):
            raise ValueError(f"目标不能是链接或联接目录：{target}")
        if target.exists() and (not target.is_dir() or any(target.iterdir())):
            raise ValueError(f"目标非空或不是目录，请使用空目录并按需合并：{target}")
        files = render(*parameters(args))
        if args.dry_run:
            print("\n".join(files))
            return 0
        for name, content in files.items():
            output = target / name
            output.parent.mkdir(parents=True, exist_ok=True)
            with output.open("x", encoding="utf-8", newline="\n") as stream:
                stream.write(content)
        print(f"已创建 {len(files)} 个文件，目录为 {target}。构建与联调状态见 .tasks/initialization.md。")
        return 0
    except (OSError, ValueError, KeyError) as exc:
        print(f"无法完成初始化，保留已有文件。原因：{exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
