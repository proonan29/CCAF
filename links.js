// ============================================================
// 키워드 심화 학습 링크 (Cowork가 이 파일을 직접 수정합니다)
// byTerm에 없는 키워드는 defaults[도메인]의 링크가 표시됩니다.
// ============================================================
window.CCAF_LINKS = {
  defaults: {
    D1: [
      { label: "Claude Agent SDK 개요", url: "https://docs.claude.com/en/api/agent-sdk/overview" },
      { label: "Tool use 공식 문서", url: "https://docs.claude.com/en/docs/agents-and-tools/tool-use/overview" }
    ],
    D2: [
      { label: "Model Context Protocol 공식 사이트", url: "https://modelcontextprotocol.io" },
      { label: "Tool use 공식 문서", url: "https://docs.claude.com/en/docs/agents-and-tools/tool-use/overview" }
    ],
    D3: [
      { label: "Claude Code 공식 문서", url: "https://docs.claude.com/en/docs/claude-code/overview" }
    ],
    D4: [
      { label: "프롬프트 엔지니어링 개요", url: "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview" }
    ],
    D5: [
      { label: "컨텍스트 윈도우 문서", url: "https://docs.claude.com/en/docs/build-with-claude/context-windows" },
      { label: "프롬프트 엔지니어링 개요", url: "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview" }
    ],
    G: [
      { label: "Claude 용어집 (Glossary)", url: "https://docs.claude.com/en/docs/about-claude/glossary" }
    ]
  },
  byTerm: {
    "agentic loop / stop_reason": [
      { label: "Messages API (stop_reason)", url: "https://docs.claude.com/en/api/messages" },
      { label: "Tool use 공식 문서", url: "https://docs.claude.com/en/docs/agents-and-tools/tool-use/overview" }
    ],
    "tool result → history": [
      { label: "Tool use 공식 문서", url: "https://docs.claude.com/en/docs/agents-and-tools/tool-use/overview" }
    ],
    "hub-and-spoke": [
      { label: "Anthropic 엔지니어링 블로그 (멀티에이전트)", url: "https://www.anthropic.com/engineering" }
    ],
    "subagent isolated context": [
      { label: "Agent SDK — Subagents", url: "https://docs.claude.com/en/api/agent-sdk/subagents" }
    ],
    "Task tool / allowedTools": [
      { label: "Agent SDK — Subagents", url: "https://docs.claude.com/en/api/agent-sdk/subagents" }
    ],
    "parallel subagents": [
      { label: "Agent SDK — Subagents", url: "https://docs.claude.com/en/api/agent-sdk/subagents" }
    ],
    "AgentDefinition": [
      { label: "Agent SDK 개요", url: "https://docs.claude.com/en/api/agent-sdk/overview" }
    ],
    "programmatic enforcement": [
      { label: "Claude Code — Hooks", url: "https://docs.claude.com/en/docs/claude-code/hooks" }
    ],
    "PostToolUse hook": [
      { label: "Claude Code — Hooks", url: "https://docs.claude.com/en/docs/claude-code/hooks" }
    ],
    "tool-call interception hook": [
      { label: "Claude Code — Hooks", url: "https://docs.claude.com/en/docs/claude-code/hooks" }
    ],
    "--resume / fork_session": [
      { label: "Claude Code — CLI 레퍼런스", url: "https://docs.claude.com/en/docs/claude-code/cli-reference" }
    ],
    "tool description": [
      { label: "Tool use 공식 문서", url: "https://docs.claude.com/en/docs/agents-and-tools/tool-use/overview" }
    ],
    "isError / errorCategory": [
      { label: "MCP — Tools 개념", url: "https://modelcontextprotocol.io/docs/concepts/tools" }
    ],
    "MCP resources": [
      { label: "MCP — Resources 개념", url: "https://modelcontextprotocol.io/docs/concepts/resources" }
    ],
    ".mcp.json vs ~/.claude.json": [
      { label: "Claude Code — MCP 설정", url: "https://docs.claude.com/en/docs/claude-code/mcp" }
    ],
    "tool_choice": [
      { label: "Tool use 공식 문서", url: "https://docs.claude.com/en/docs/agents-and-tools/tool-use/overview" }
    ],
    "CLAUDE.md 계층": [
      { label: "Claude Code — Memory (CLAUDE.md)", url: "https://docs.claude.com/en/docs/claude-code/memory" }
    ],
    "@import": [
      { label: "Claude Code — Memory (CLAUDE.md)", url: "https://docs.claude.com/en/docs/claude-code/memory" }
    ],
    ".claude/rules/": [
      { label: "Claude Code — Memory (CLAUDE.md)", url: "https://docs.claude.com/en/docs/claude-code/memory" }
    ],
    "/memory, /compact": [
      { label: "Claude Code — Slash commands", url: "https://docs.claude.com/en/docs/claude-code/slash-commands" }
    ],
    "slash commands": [
      { label: "Claude Code — Slash commands", url: "https://docs.claude.com/en/docs/claude-code/slash-commands" }
    ],
    "Skills / SKILL.md": [
      { label: "Agent Skills 문서", url: "https://docs.claude.com/en/docs/agents-and-tools/agent-skills/overview" }
    ],
    "plan mode vs direct": [
      { label: "Claude Code — Common workflows", url: "https://docs.claude.com/en/docs/claude-code/common-workflows" }
    ],
    "Explore subagent": [
      { label: "Claude Code — Common workflows", url: "https://docs.claude.com/en/docs/claude-code/common-workflows" }
    ],
    "CI/CD: -p / --print": [
      { label: "Claude Code — CLI 레퍼런스", url: "https://docs.claude.com/en/docs/claude-code/cli-reference" }
    ],
    "--output-format json / --json-schema": [
      { label: "Claude Code — CLI 레퍼런스", url: "https://docs.claude.com/en/docs/claude-code/cli-reference" }
    ],
    "few-shot prompting": [
      { label: "프롬프트 엔지니어링 — 예시 활용(multishot)", url: "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/multishot-prompting" }
    ],
    "explicit criteria": [
      { label: "프롬프트 엔지니어링 — 명확하고 직접적으로", url: "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/be-clear-and-direct" }
    ],
    "tool_use + JSON schema": [
      { label: "Tool use 공식 문서", url: "https://docs.claude.com/en/docs/agents-and-tools/tool-use/overview" }
    ],
    "nullable / optional 필드": [
      { label: "Tool use 공식 문서", url: "https://docs.claude.com/en/docs/agents-and-tools/tool-use/overview" }
    ],
    "Message Batches API": [
      { label: "Batch processing 문서", url: "https://docs.claude.com/en/docs/build-with-claude/batch-processing" }
    ],
    "batch 실패 처리": [
      { label: "Batch processing 문서", url: "https://docs.claude.com/en/docs/build-with-claude/batch-processing" }
    ],
    "lost in the middle": [
      { label: "긴 컨텍스트 프롬프팅 팁", url: "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/long-context-tips" }
    ],
    "progressive summarization 위험": [
      { label: "컨텍스트 윈도우 문서", url: "https://docs.claude.com/en/docs/build-with-claude/context-windows" }
    ],
    "Agentic Loop": [
      { label: "Claude Agent SDK 개요", url: "https://docs.claude.com/en/api/agent-sdk/overview" },
      { label: "Tool use 공식 문서", url: "https://docs.claude.com/en/docs/agents-and-tools/tool-use/overview" }
    ],
    "coordinator (코디네이터)": [
      { label: "Agent SDK — Subagents", url: "https://docs.claude.com/en/api/agent-sdk/subagents" }
    ],
    "Hook (훅)": [
      { label: "Claude Code — Hooks", url: "https://docs.claude.com/en/docs/claude-code/hooks" }
    ],
    "Grep": [
      { label: "Claude Code — Common workflows", url: "https://docs.claude.com/en/docs/claude-code/common-workflows" }
    ],
    "Glob": [
      { label: "Claude Code — Common workflows", url: "https://docs.claude.com/en/docs/claude-code/common-workflows" }
    ],
    "하네스 (Harness)": [
      { label: "Claude Agent SDK 개요", url: "https://docs.claude.com/en/api/agent-sdk/overview" }
    ],
    "HEADLESS (헤드리스)": [
      { label: "Claude Code — CLI 레퍼런스", url: "https://docs.claude.com/en/docs/claude-code/cli-reference" }
    ],
    "ZERO_SHOT (제로샷)": [
      { label: "프롬프트 엔지니어링 — 예시 활용(multishot)", url: "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/multishot-prompting" }
    ],
    "context / context window (컨텍스트 윈도우)": [
      { label: "컨텍스트 윈도우 문서", url: "https://docs.claude.com/en/docs/build-with-claude/context-windows" },
      { label: "긴 컨텍스트 프롬프팅 팁", url: "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/long-context-tips" }
    ]
  }
};
