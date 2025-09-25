# GitHub Issue Workflow Task

## Task: Process GitHub Issue #{number_issue}

### Objective

Automate the complete workflow for handling a GitHub issue from reading to creating a WIP pull request with proper assignments.

### Prerequisites

- GitHub MCP server is installed and configured
- Proper repository access and permissions
- Git configured locally

### Execution Steps

#### 1. Read and Analyze Issue

```
Action: Fetch issue #{number_issue} from GitHub
- Read issue title, description, and all metadata
- Identify acceptance criteria and requirements
- Note any mentioned dependencies or blockers
- Extract reviewer information from issue fields
```

#### 2. Create Development Plan

```
Based on the issue analysis, create a structured plan:

a) Technical Analysis:
   - Identify affected components/modules
   - List required changes (files, functions, tests)
   - Note potential impacts on existing functionality

b) Implementation Steps:
   - Break down the work into logical commits
   - Define the order of implementation
   - Estimate complexity for each step

c) Testing Strategy:
   - Unit tests needed
   - Integration tests required
   - Manual testing scenarios

d) Timeline:
   - Estimated completion time
   - Milestones if applicable
```

#### 3. Update Issue Status

```
Action: Change issue status to "In Progress"
- Update issue status via GitHub API
- Add comment noting work has started
- Tag relevant team members if needed
```

#### 4. Create Development Branch

```
Action: Create new feature branch
- Branch naming convention: feature/issue-{number_issue}-{brief-description}
- Example: feature/issue-123-add-user-authentication
- Push branch to remote repository
```

#### 5. Create Draft Pull Request

```
Action: Create WIP Pull Request
- Title format: "WIP: #{number_issue} - {issue_title}"
- PR Description template:

## Description

[WIP] Implementation for issue #{number_issue} - {issue_description}

## Type of Change

- [ ] 🐛 Bug fix (non-breaking change which fixes an issue)
- [ ] ✨ New feature (non-breaking change which adds functionality)
- [ ] 💥 Breaking change (fix or feature that would cause existing functionality to not work as expected)
- [ ] 📚 Documentation update
- [ ] 🔧 Refactoring (no functional changes)
- [ ] ⚡ Performance improvement
- [ ] 🧪 Test update

## Testing

- [ ] Tests pass locally with my changes
- [ ] I have added tests that prove my fix is effective or that my feature works
- [ ] New and existing unit tests pass locally with my changes

## Code Quality

- [ ] My code follows the style guidelines of this project
- [ ] I have performed a self-review of my own code
- [ ] I have commented my code, particularly in hard-to-understand areas
- [ ] My changes generate no new warnings

## Screenshots (if applicable)

Add screenshots here if your changes affect the UI.

## Related Issues

Closes #{number_issue}

---

**Note**: This PR will automatically run linting and formatting checks. Please ensure all checks pass before requesting a review.

🚧 **Status: Work in Progress**

- Set PR as draft
- Link PR to issue
```

#### 6. Assign Reviewer

```
Action: Extract reviewer from issue and assign to PR
- Read reviewer field from issue metadata
- Assign extracted reviewer(s) to the pull request
- Add reviewers to PR watchers list
```

### Output Format

```
✅ Issue #{number_issue} processed successfully

📋 Summary:
- Issue Title: {title}
- Status: In Progress
- Branch: {branch_name}
- PR: #{pr_number} (Draft)
- Reviewer: @{reviewer_username}

📊 Development Plan:
{formatted_plan}

🔗 Links:
- Issue: {issue_url}
- Pull Request: {pr_url}
```

### Error Handling

- If issue doesn't exist: Report error and stop
- If reviewer field is empty: Proceed without assignment, notify in output
- If branch creation fails: Check for existing branch, suggest alternative name
- If PR creation fails: Check for existing PR, provide manual steps

### Additional Notes

- Always prefix PR title with "WIP:" for draft PRs
- Ensure commit messages follow conventional format
- Update issue with PR link after creation
- Consider adding labels based on issue type
