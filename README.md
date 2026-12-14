# Agent Plugins

Agent Plugins 是我的个人插件市场，用来集中存放日常开发中常用的插件，方便在多个 Agent 中复用。

## 插件列表

| 插件 | Skill | 用途 |
| --- | --- | --- |
| [fullstack-code-review](plugins/fullstack-code-review/) | [code-review](plugins/fullstack-code-review/skills/code-review/SKILL.md) | 审查工作区改动、提交、分支或 PR。按严重程度列出问题、代码位置、影响和修复建议，默认不改代码。 |
| [git-commit](plugins/git-commit/) | [git-commit](plugins/git-commit/skills/git-commit/SKILL.md) | 检查仓库提交规范，按改动目的拆分提交，默认用中文编写提交信息。只有明确要求提交时才会创建提交。 |

代码审查目前提供了前端专项规则，覆盖 [React 和 Next.js](plugins/fullstack-code-review/skills/code-review/references/stacks/react.md) 以及 [TanStack Query、Router 和 Start](plugins/fullstack-code-review/skills/code-review/references/stacks/tanstack.md)。

## 支持的 Agent

| Agent | `fullstack-code-review` | `git-commit` |
| --- | --- | --- |
| [Claude Code](#claude-code) | 插件市场 | 插件市场 |
| [Codex](#codex) | 单独加载 Skill | 插件市场 |
| [ZCode](#zcode) | 插件市场 | 插件市场 |
| [Kimi Code](#kimi-code) | 单独加载 Skill | 单独加载 Skill |
| [Pi](#pi) | Pi 包 | Pi 包 |
| [Antigravity](#antigravity) | 本地插件 | 本地插件 |

## 安装与使用

先将本仓库克隆到本地。以下终端命令在本仓库根目录执行，适用于 macOS 和 Linux。安装后，在要审查或提交代码的项目中打开新会话。

### Claude Code

添加 [Claude Code 插件市场](.claude-plugin/marketplace.json)，然后按需执行对应的安装命令。

```sh
claude plugin marketplace add "$PWD"
claude plugin install fullstack-code-review@agent-plugins
claude plugin install git-commit@agent-plugins
```

在会话中使用 [`/插件名:技能名`](https://code.claude.com/docs/en/plugins/overview) 调用。

```text
/fullstack-code-review:code-review 审查当前分支相对 main 的改动，重点检查缓存失效逻辑。
/git-commit:git-commit 只提交本次缓存修复，使用中文提交信息。
```

### Codex

[Codex 插件市场](.agents/plugins/marketplace.json) 目前只收录了 `git-commit`。在终端执行以下命令安装。

```sh
codex plugin marketplace add "$PWD"
codex plugin add git-commit@agent-plugins
```

如需代码审查，可将 `code-review` 链接到 [Codex 用户级 Skill 目录](https://developers.openai.com/codex/skills/)。如果已有同名 Skill，请先确认要使用的版本。

```sh
mkdir -p "$HOME/.agents/skills"
ln -s "$PWD/plugins/fullstack-code-review/skills/code-review" "$HOME/.agents/skills/"
```

在会话中输入 `$`，选择「代码审查」或「Git 提交」，再描述任务。例如，选择「Git 提交」后输入「分析当前改动，列出建议的提交分组，暂不提交」。

### ZCode

1. 打开工作区，进入「设置 → 插件 → 创建 → 添加插件市场」。
2. 选择本仓库根目录的 [marketplace.json](marketplace.json)，在「个人」下找到 `agent-plugins`，安装需要的插件。
3. 在输入框键入 `/`，从「技能」中选择 `code-review` 或 `git-commit`，再描述任务。详见 [ZCode 插件文档](https://www.zcode.network/cn/docs/plugin/)。

### Kimi Code

[marketplace.kimi.json](marketplace.kimi.json) 的条目使用 `name`，与 [Kimi 自定义市场文档](https://www.kimi.com/code/docs/kimi-code-cli/customization/plugins.html) 要求的 `id` 不一致。建议在桌面端或 CLI 中直接使用 [Agent Skills](https://www.kimi.com/code/docs/kimi-code-cli/customization/skills.html)。

将需要的 Skill 目录完整复制到 Kimi 的用户级技能目录（默认为 `~/.kimi-code/skills/`），保留目录名和全部子目录。

- [plugins/fullstack-code-review/skills/code-review/](plugins/fullstack-code-review/skills/code-review/) → `~/.kimi-code/skills/code-review/`
- [plugins/git-commit/skills/git-commit/](plugins/git-commit/skills/git-commit/) → `~/.kimi-code/skills/git-commit/`

在会话中输入 `/skill:` 选择技能。

```text
/skill:code-review 审查工作区改动，重点检查表单提交失败后是否保留用户输入。
/skill:git-commit 按功能拆分并提交当前改动，用中文说明每次提交的目的。
```

### Pi

将本仓库作为一个 [Pi 包](https://docs.pi.dev/latest/packages) 安装，即可加载两个技能。Pi 直接读取本地目录，请保留仓库。

```sh
pi install "$PWD"
```

如果只需要一个技能，改为执行 `pi install "$PWD/plugins/fullstack-code-review"` 或 `pi install "$PWD/plugins/git-commit"`。

在会话中使用 [`/skill:技能名`](https://docs.pi.dev/latest/skills) 调用。

```text
/skill:code-review 审查当前分支相对 main 的改动。
/skill:git-commit 分析当前改动，列出建议的提交分组，暂不提交。
```

### Antigravity

使用 [Antigravity CLI](https://antigravity.google/docs/plugins/) 按需安装本地插件。

```sh
agy plugin install ./plugins/fullstack-code-review
agy plugin install ./plugins/git-commit
```

使用 Antigravity App 或 IDE 时，也可以将 `plugins/fullstack-code-review/` 或 `plugins/git-commit/` 整个目录复制到目标项目的 `.agents/plugins/` 下。要在所有项目中使用，复制到 `~/.gemini/config/plugins/` 下。请保留隐藏目录 `.antigravity-plugin/`。

在会话中直接输入 `/技能名` 调用。

```text
/code-review 审查工作区改动，重点检查错误处理。
/git-commit 只提交本次错误处理的改动，使用中文提交信息。
```
