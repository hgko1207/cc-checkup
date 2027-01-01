// 위험 명령 차단 훅 "바로 고치기": cc-ready의 차단 훅(templates/hooks)을 저장소에 넣고
// settings.json PreToolUse에 등록한다. 플러그인을 설치하지 않은 저장소에도 바로 쓰도록 파일로 넣는다.
import { readFileSync } from "node:fs";

// 폴더 이름에 cc-ready 버전을 붙인다. 이미 있는 파일은 덮어쓰지 않으므로, 같은 폴더를 쓰면 옛 파일과 새 파일이 섞여
// 평범한 명령까지 "검사 중 오류"로 막힌다. 훅 복사본을 새 버전으로 바꾸면 이 이름도 바꾼다
export const HOOK_DIR = ".claude/hooks/cc-guard-0.9";
const NAMES = [
  "block-dangerous-bash.cjs",
  "lib.cjs",
  "shell.cjs",
  "bash-tree.cjs",
  "fetch-flow.cjs",
  "inline-code.cjs",
  "shell-writes.cjs",
];

export const HOOK_ENTRY = {
  matcher: "Bash|PowerShell",
  hooks: [
    {
      type: "command",
      command: `node "$CLAUDE_PROJECT_DIR/${HOOK_DIR}/block-dangerous-bash.cjs"`,
      timeout: 10,
    },
  ],
};

// src/와 dist/ 모두 옆의 templates/hooks에서 읽는다 (빌드 때 dist로 복사)
export function hookFiles(): { path: string; content: string }[] {
  return NAMES.map((name) => ({
    path: `${HOOK_DIR}/${name}`,
    content: readFileSync(new URL(`./templates/hooks/${name}`, import.meta.url), "utf8"),
  }));
}
