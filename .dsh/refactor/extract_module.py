#!/usr/bin/env python3
"""
平台底座化 —— 单模块抽取工具（确定性、可并行）。

按静态映射把 backend/src/main/java 下的类移动到对应 Maven 模块，并：
  1) 改写 package 声明；
  2) 改写所有 import / 内联的旧 FQCN（com.contract.* -> com.platform.*）；
  3) 为「原本同包、拆分后跨包」的引用补 import。

每个 --module 只处理属于该模块的文件，因此多个进程可以并行执行且互不重叠。
用法：
    python3 .dsh/refactor/extract_module.py --module system
    python3 .dsh/refactor/extract_module.py --module common --dry-run
"""
import argparse
import os
import re
import shutil
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
SRC = os.path.join(ROOT, "backend", "src", "main", "java", "com", "contract")
BACKEND_JAVA = os.path.join(ROOT, "backend", "src", "main", "java")

# module -> {subdir: {class names}}
MODULES = {
    "common": {
        "annotation": {"DataScope", "FieldPermission", "PlatformPermission", "RequiresPermissions"},
        "aspect": {"ApiLogAspect", "ApiLoggingAspect"},
        "constant": {"PlatformConstants"},
        "controller": {"BaseController"},
        "dto": {"ApiResponse", "DataScope", "PageRequest", "PageResponse"},
        "entity": {"BaseEntity"},
        "exception": {"BusinessException", "ErrorCode", "GlobalExceptionHandler"},
        "service": {"BaseService"},
    },
    "system": {
        "entity": {"SysConfig", "SysDept", "SysDictData", "SysDictType", "SysFieldPermission",
                   "SysLog", "SysMenu", "SysPermission", "SysRole", "SysRoleMenu", "SysUser"},
        "repository": {"FieldPermissionRepository", "SysConfigRepository", "SysDeptRepository",
                       "SysDictDataRepository", "SysDictTypeRepository", "SysLogRepository",
                       "SysMenuRepository", "SysPermissionRepository", "SysRoleMenuRepository",
                       "SysRoleRepository", "UserRepository"},
        "service": {"DataScopeCalculator", "FieldPermissionService", "SysConfigService",
                    "SysDeptService", "SysDictService", "SysLogService", "SysMenuService",
                    "SysPermissionService", "SysRoleMenuService", "SysRoleService",
                    "UnifiedPermissionService", "UserService"},
        "service/impl": {"DataScopeCalculatorImpl", "SysConfigServiceImpl",
                         "SysPermissionServiceImpl", "UnifiedPermissionServiceImpl"},
        "controller": {"SysConfigController", "SysDeptController", "SysDictController",
                       "SysLogController", "SysMenuController", "SysRoleController",
                       "SystemController", "UserController"},
        "dto": {"UserRequest"},
    },
    "security": {
        "config": {"JwtTokenProvider", "JwtAuthenticationFilter"},
        "interceptor": {"DataScopeInterceptor", "PermissionInterceptor"},
        "aspect": {"DataScopeAspect", "FieldPermissionAspect"},
        "service": {"AuthService"},
        "controller": {"AuthController"},
        "dto": {"LoginRequest"},
    },
    "workflow": {
        "entity": {"BusinessFlow"},
        "repository": {"BusinessFlowRepository"},
        "service": {"BusinessFlowService", "FlowableWorkflowService"},
        "controller": {"BusinessFlowController", "FlowableController"},
        "listener": {"ProcessEndListener", "TaskAssignListener"},
    },
    "contract": {
        "entity": {"AIReviewRecord", "ApprovalTask", "Contract", "ContractMilestone",
                   "Message", "WorkflowInstance"},
        "repository": {"AIReviewRecordRepository", "ApprovalTaskRepository", "ContractRepository",
                       "MessageRepository", "MilestoneRepository", "WorkflowInstanceRepository"},
        "service": {"AIReviewService", "ApprovalService", "ContractApprovalService",
                    "ContractService", "MessageService", "MilestoneService"},
        "controller": {"AIController", "ApprovalController", "ContractApprovalController",
                       "ContractController", "ContractStatsController", "MessageController",
                       "MilestoneController"},
        "dto": {"ContractRequest"},
        "listener": {"ContractApprovalTaskListener"},
    },
    "backend": {
        "": {"ContractApplication"},
        "config": {"CorsConfig", "DataInitializer", "FlowableAutoDeployConfig", "FlowableConfig",
                   "FlowableIdentityInitConfig", "JpaAuditingConfig", "PasswordEncoderConfig",
                   "PlatformCoreFilter", "RateLimitFilter", "SecurityConfig"},
    },
}

SECURITY_SUBDIR_REMAP = {"config": "jwt"}

# 逻辑模块名 -> Maven 模块目录
MODULE_DIR = {
    "common": "platform-common",
    "system": "platform-system",
    "security": "platform-security",
    "workflow": "platform-workflow",
    "report": "platform-report",
    "contract": "contract-application",
    "backend": "backend",
}


def old_pkg(subdir):
    return "com.contract" + (("." + subdir.replace("/", ".")) if subdir else "")


def new_pkg(module, subdir):
    if module == "backend":
        return "com.contract" + (("." + subdir.replace("/", ".")) if subdir else "")
    if module == "contract":
        return "com.contract" + (("." + subdir.replace("/", ".")) if subdir else "")
    sub = subdir
    if module == "security":
        sub = SECURITY_SUBDIR_REMAP.get(subdir, subdir)
    return "com.platform." + module + (("." + sub.replace("/", ".")) if sub else "")


def build_tables():
    """returns (class_owner, fqcn_map, pkg_classes)
    class_owner: old_fqcn -> (module, subdir)
    fqcn_map: old_fqcn -> new_fqcn
    pkg_classes: old_pkg -> {class: new_fqcn}
    """
    owner, fqcn_map, pkg_classes = {}, {}, {}
    for module, subdirs in MODULES.items():
        for subdir, classes in subdirs.items():
            op = old_pkg(subdir)
            np = new_pkg(module, subdir)
            pkg_classes.setdefault(op, {})
            for c in classes:
                oldfq = f"{op}.{c}" if op else c
                newfq = f"{np}.{c}"
                owner[oldfq] = (module, subdir)
                fqcn_map[oldfq] = newfq
                pkg_classes[op][c] = newfq
    return owner, fqcn_map, pkg_classes


OWNER, FQCN_MAP, PKG_CLASSES = build_tables()


def rewrite(content, module, subdir, cls):
    op = old_pkg(subdir)
    np = new_pkg(module, subdir)
    text = content

    # 1) package
    text = re.sub(r"^package\s+[\w.]+;", f"package {np};", text, count=1, flags=re.M)

    # 2) FQCN 替换
    for oldfq, newfq in FQCN_MAP.items():
        if oldfq == newfq:
            continue
        text = re.sub(r"(?<![\w.])" + re.escape(oldfq) + r"(?![\w])", newfq, text)

    # 3) 补 import：原本同包、拆分后跨包的引用
    declared = set(re.findall(r"\b(?:class|interface|enum|record)\s+(\w+)", text))
    body = "\n".join(l for l in text.splitlines() if not l.strip().startswith("import "))
    missing = []
    for c, newfq in PKG_CLASSES.get(op, {}).items():
        if c == cls or c in declared:
            continue
        if newfq.rsplit(".", 1)[0] == np:  # 仍在同一新包
            continue
        if re.search(r"^import\s+(?:static\s+)?[\w.]+\.%s;" % re.escape(c), text, re.M):
            continue
        if re.search(r"(?<![\w.])" + re.escape(c) + r"(?![\w])", body):
            missing.append(newfq)
    if missing:
        import_block = "".join(f"import {m};\n" for m in sorted(set(missing)))
        lines = text.splitlines(keepends=True)
        last_import = -1
        for i, l in enumerate(lines):
            if l.startswith("import "):
                last_import = i
        if last_import >= 0:
            lines.insert(last_import + 1, import_block)
        else:
            for i, l in enumerate(lines):
                if l.startswith("package "):
                    lines.insert(i + 1, "\n" + import_block)
                    break
        text = "".join(lines)
    return text, op, np


def target_path(module, subdir, cls):
    np = new_pkg(module, subdir)
    return os.path.join(ROOT, MODULE_DIR[module], "src", "main", "java", np.replace(".", "/"), cls + ".java")


def find_source(subdir, cls):
    p = os.path.join(SRC, subdir, cls + ".java") if subdir else os.path.join(SRC, cls + ".java")
    return p if os.path.exists(p) else None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--module", required=True, choices=list(MODULES.keys()))
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    module = args.module
    moved, missing = [], []
    for subdir, classes in MODULES[module].items():
        for cls in sorted(classes):
            src = find_source(subdir, cls)
            if not src:
                missing.append(f"{subdir}/{cls}.java")
                continue
            with open(src, encoding="utf-8") as fh:
                content = fh.read()
            new_content, op, np = rewrite(content, module, subdir, cls)
            dst = target_path(module, subdir, cls)
            moved.append((src, dst, op, np))
            if args.dry_run:
                continue
            os.makedirs(os.path.dirname(dst), exist_ok=True)
            with open(dst, "w", encoding="utf-8") as fh:
                fh.write(new_content)
            if os.path.abspath(src) != os.path.abspath(dst):
                os.remove(src)

    print(f"[{module}] processed={len(moved)} missing={len(missing)}")
    for src, dst, op, np in moved:
        print(f"  {op} -> {np}")
    for m in missing:
        print(f"  !! NOT FOUND: {m}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
