export interface CommandExample {
  description: string;
  code: string;
}

export interface Command {
  id: string;
  name: string;
  description: string;
  category: string;
  syntax: string;
  examples: CommandExample[];
  flags?: { name: string; description: string }[];
}

export const commands: Command[] = [
  {
    id: "auth-status",
    name: "gh auth status",
    description: "Check authentication status",
    category: "Authentication",
    syntax: "gh auth status [flags]",
    examples: [
      {
        description: "Check status of all accounts",
        code: "gh auth status"
      },
      {
        description: "Check status for a specific hostname",
        code: "gh auth status --hostname github.com"
      }
    ]
  },
  {
    id: "api-user",
    name: "gh api user",
    description: "Get information about the authenticated user",
    category: "API",
    syntax: "gh api user [flags]",
    examples: [
      {
        description: "Fetch current user profile",
        code: "gh api user"
      },
      {
        description: "Fetch specific fields (login, name)",
        code: "gh api user --jq '.login, .name'"
      },
      {
        description: "Fetch starred repositories",
        code: "gh api user/starred"
      }
    ]
  },
  {
    id: "repo-list",
    name: "gh repo list",
    description: "List repositories owned by user or organization",
    category: "Repository",
    syntax: "gh repo list [<owner>] [flags]",
    examples: [
      {
        description: "List your own repositories",
        code: "gh repo list"
      },
      {
        description: "List first 10 repositories",
        code: "gh repo list --limit 10"
      },
      {
        description: "List repositories for an organization",
        code: "gh repo list microsoft"
      },
      {
        description: "List with specific fields",
        code: "gh repo list --json name,description,url"
      }
    ],
    flags: [
      { name: "--limit", description: "Maximum number of repositories to fetch" },
      { name: "--json", description: "Output JSON with the specified fields" },
      { name: "--visibility", description: "Filter by visibility: public, private, internal" }
    ]
  },
  {
    id: "repo-view",
    name: "gh repo view",
    description: "View a repository",
    category: "Repository",
    syntax: "gh repo view [<repository>] [flags]",
    examples: [
      {
        description: "View current repository",
        code: "gh repo view"
      },
      {
        description: "View specific repository details in JSON",
        code: "gh repo view cli/cli --json name,description,url"
      },
      {
        description: "Open repository in browser",
        code: "gh repo view --web"
      }
    ]
  },
  {
    id: "issue-list",
    name: "gh issue list",
    description: "List issues in a repository",
    category: "Issue",
    syntax: "gh issue list [flags]",
    examples: [
      {
        description: "List open issues",
        code: "gh issue list"
      },
      {
        description: "List issues in a specific repo",
        code: "gh issue list --repo cli/cli --limit 5"
      },
      {
        description: "List issues with specific label",
        code: "gh issue list --label bug"
      },
      {
        description: "List issues assigned to you",
        code: "gh issue list --assignee @me"
      }
    ],
    flags: [
      { name: "--repo", description: "Select another repository using the [HOST/]OWNER/REPO format" },
      { name: "--limit", description: "Maximum number of issues to fetch" },
      { name: "--label", description: "Filter by label" },
      { name: "--assignee", description: "Filter by assignee" }
    ]
  },
  {
    id: "pr-list",
    name: "gh pr list",
    description: "List pull requests in a repository",
    category: "Pull Request",
    syntax: "gh pr list [flags]",
    examples: [
      {
        description: "List open pull requests",
        code: "gh pr list"
      },
      {
        description: "List PRs in a specific repo",
        code: "gh pr list --repo cli/cli --limit 5"
      },
      {
        description: "List pull requests with specific state",
        code: "gh pr list --state merged"
      }
    ],
    flags: [
      { name: "--repo", description: "Select another repository using the [HOST/]OWNER/REPO format" },
      { name: "--limit", description: "Maximum number of PRs to fetch" },
      { name: "--state", description: "Filter by state: open, closed, merged, all" }
    ]
  },
  {
    id: "search-repos",
    name: "gh search repos",
    description: "Search for repositories",
    category: "Search",
    syntax: "gh search repos <query> [flags]",
    examples: [
      {
        description: "Search for repositories matching 'docker'",
        code: "gh search repos docker"
      },
      {
        description: "Search with qualifiers",
        code: "gh search repos 'topic:kubernetes language:go'"
      },
      {
        description: "Search and limit results",
        code: "gh search repos 'docker kubernetes' --limit 5"
      }
    ],
    flags: [
      { name: "--limit", description: "Maximum number of results to fetch" }
    ]
  },
  {
    id: "search-issues",
    name: "gh search issues",
    description: "Search for issues and pull requests",
    category: "Search",
    syntax: "gh search issues <query> [flags]",
    examples: [
      {
        description: "Search for open bugs in a repo",
        code: "gh search issues --repo cli/cli 'bug fix state:open'"
      }
    ]
  },
  {
    id: "gist-list",
    name: "gh gist list",
    description: "List your gists",
    category: "Gist",
    syntax: "gh gist list [flags]",
    examples: [
      {
        description: "List all gists",
        code: "gh gist list"
      },
      {
        description: "List public gists only",
        code: "gh gist list --public"
      }
    ]
  },
  {
    id: "release-list",
    name: "gh release list",
    description: "List releases in a repository",
    category: "Release",
    syntax: "gh release list [flags]",
    examples: [
      {
        description: "List recent releases",
        code: "gh release list"
      },
      {
        description: "List releases for a specific repo",
        code: "gh release list --repo cli/cli --limit 5"
      },
      {
        description: "List releases excluding drafts",
        code: "gh release list --exclude-drafts"
      }
    ]
  },
  {
    id: "workflow-list",
    name: "gh workflow list",
    description: "List workflows",
    category: "Actions",
    syntax: "gh workflow list [flags]",
    examples: [
      {
        description: "List all workflows",
        code: "gh workflow list"
      },
      {
        description: "List workflows including disabled ones",
        code: "gh workflow list --all"
      }
    ]
  },
  {
    id: "run-list",
    name: "gh run list",
    description: "List workflow runs",
    category: "Actions",
    syntax: "gh run list [flags]",
    examples: [
      {
        description: "List recent workflow runs",
        code: "gh run list"
      },
      {
        description: "List runs for a specific repo",
        code: "gh run list --repo cli/cli --limit 5"
      },
      {
        description: "List runs for a specific workflow",
        code: "gh run list --workflow deploy.yml"
      }
    ]
  }
];

export const categories = Array.from(new Set(commands.map(c => c.category))).sort();
