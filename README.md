# Agent Plugins

Agent Plugins 提供代码审查和 Git 提交两个插件，可在不同的编程 Agent 中复用同一套技能（Skill）。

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

选择上表中的 Agent，按对应说明安装。Claude Code 和 Codex 的插件市场可以直接从 GitHub 添加。

如果安装步骤需要仓库文件，可以 [下载 ZIP](https://github.com/Shanshi66/agent-plugins/archive/refs/heads/main.zip) 并解压，或使用 Git 克隆仓库。

```sh
git clone https://github.com/Shanshi66/agent-plugins.git
cd agent-plugins
```

下文的 `plugins/...` 路径相对于本仓库根目录。「目标项目」指要审查或提交代码的项目，`~` 表示当前用户的主目录。安装后，在目标项目中打开新会话。

### Claude Code

添加 [Claude Code 插件市场](.claude-plugin/marketplace.json)，然后按需执行对应的安装命令。

```sh
claude plugin marketplace add https://github.com/Shanshi66/agent-plugins.git
claude plugin install fullstack-code-review@agent-plugins
claude plugin install git-commit@agent-plugins
```

在会话中使用 [`/插件名:技能名`](https://code.claude.com/docs/en/plugins/overview) 调用。

```text
/fullstack-code-review:code-review 审查当前分支相对默认分支的改动，重点检查缓存失效逻辑。
/git-commit:git-commit 只提交本次缓存修复，使用中文提交信息。
```

### Codex

[Codex 插件市场](.agents/plugins/marketplace.json) 目前只收录了 `git-commit`。在终端执行以下命令安装。

```sh
codex plugin marketplace add https://github.com/Shanshi66/agent-plugins.git
codex plugin add git-commit@agent-plugins
```

如需代码审查，将 [code-review](plugins/fullstack-code-review/skills/code-review/) 整个目录复制到以下任一 [Codex 技能目录](https://developers.openai.com/codex/skills/) 下。

- 仅当前项目使用，复制到目标项目的 `.agents/skills/` 下。
- 所有项目共用，复制到 `~/.agents/skills/` 下。

在会话中输入 `$`，选择 `code-review`（代码审查）或 `git-commit`（Git 提交），再描述任务。例如，选择 `git-commit` 后输入「分析当前改动，列出建议的提交分组，暂不提交」。

### ZCode

1. 打开工作区，进入「设置 → 插件 → 创建 → 添加插件市场」。
2. 选择本仓库根目录的 [marketplace.json](marketplace.json)，在「个人」下找到 `agent-plugins`，安装需要的插件。
3. 在输入框键入 `/`，从「技能」中选择 `code-review` 或 `git-commit`，再描述任务。详见 [ZCode 插件文档](https://www.zcode.network/cn/docs/plugin/)。

### Kimi Code

建议直接使用 [Agent Skills](https://www.kimi.com/code/docs/kimi-code-cli/customization/skills.html) 安装。[marketplace.kimi.json](marketplace.kimi.json) 使用 `name` 标识插件，与 [Kimi 自定义市场](https://www.kimi.com/code/docs/kimi-code-cli/customization/plugins.html) 要求的 `id` 不一致。

将需要的技能目录完整复制到目标项目的 `.kimi-code/skills/` 下。要在所有项目中使用，复制到用户级技能目录（默认为 `~/.kimi-code/skills/`）。

- [plugins/fullstack-code-review/skills/code-review/](plugins/fullstack-code-review/skills/code-review/)
- [plugins/git-commit/skills/git-commit/](plugins/git-commit/skills/git-commit/)

在会话中输入 `/skill:` 选择技能。

```text
/skill:code-review 审查工作区改动，重点检查表单提交失败后是否保留用户输入。
/skill:git-commit 按功能拆分并提交当前改动，用中文说明每次提交的目的。
```

### Pi

在克隆或解压后的仓库根目录执行以下命令，将两个技能作为一个 [Pi 包](https://docs.pi.dev/latest/packages) 安装。Pi 直接读取该目录，安装后请保留它。

```sh
pi install ./
```

如果只需要一个技能，改为执行 `pi install ./plugins/fullstack-code-review` 或 `pi install ./plugins/git-commit`。

在会话中使用 [`/skill:技能名`](https://docs.pi.dev/latest/skills) 调用。

```text
/skill:code-review 审查当前分支相对默认分支的改动。
/skill:git-commit 分析当前改动，列出建议的提交分组，暂不提交。
```

### Antigravity

在克隆或解压后的仓库根目录使用 [Antigravity CLI](https://antigravity.google/docs/plugins/) 按需安装插件。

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
