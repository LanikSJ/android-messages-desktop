# Agent Rules & Project Standards for android-messages-desktop

## Repository Overview

android-messages-desktop is a desktop client for Android Messages built with Electron.

## Code Standards and Practices

### TypeScript & Electron Standards

- Write clean, maintainable TypeScript following modern ES best practices
- Use proper TypeScript types and interfaces for Electron main/renderer processes
- Implement proper error handling and response status codes
- Follow Electron best practices and API usage patterns

### Documentation Standards

- Include clear setup and deployment instructions
- Document Electron-specific configurations and builds
- Provide platform-specific installation instructions for macOS, Windows, Linux
- Use markdown formatting consistently

### Markdown Compliance Requirements (MANDATORY)

- **ALL markdown files (.md) MUST pass markdownlint validation** with zero errors or warnings
- Run `markdownlint <filename>` on every markdown file before considering it complete
- Follow the project's `.markdownlint.json` configuration strictly
- Common requirements include:
  - Maximum line length of 80 characters (MD013)
  - Consistent heading styles and hierarchy
  - Proper list formatting and indentation
  - Blank lines around headings and code blocks
  - Consistent link and reference formatting
  - No trailing whitespace
  - Files must end with newlines
  - Proper table formatting when applicable
- Use `markdownlint --fix <filename>` for auto-fixable issues when available
- Validate markdown files in CI/CD pipelines where applicable

### Development Guidelines

#### When Making Changes

- Preserve existing functionality unless explicitly asked to change it
- Update documentation when modifying Electron behavior
- Test changes locally with `npm run dev` or `electron .` before releasing
- **DO NOT commit changes to git repositories directly unless the
  user explicitly approves it**
- **Always run markdownlint and fix all issues in markdown files before considering changes complete**
- Run `npm run lint` to format and fix working tree
- Draft a commit message after every change following the convention
  below, but **do not commit until the user explicitly approves it**

#### Commit Message Convention

- Use the conventional commit format: `type(scope): description`
- Common types: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `ci`
- Commit descriptions should be a bullet list of changes made
- Bullet lines in commit messages may be unlimited width
- Keep each commit bullet on a single line; the 80-character
  line limit applies to markdown files, not commit messages
- Example:

  ```text
  docs(AGENTS.md): update agent rules for android-messages-desktop project

  - this file had the wrong data from a totally different repository
  ```

##### Commit Types

- **feat**: A new feature
- **fix**: A bug fix
- **docs**: Documentation only changes
- **style**: Formatting (white-space, etc)
- **refactor**: Code change that neither fixes a bug nor adds a feature
- **perf**: Performance improvement
- **test**: Adding or correcting tests
- **chore**: Changes to build process or auxiliary tools

##### Scope Guidelines

- **action**: main action logic
- **electron**: Electron app code
- **docs**: documentation
- **tests**: test-related
- **ci**: CI/CD configuration
- **deps**: dependency updates

### Electron App Standards

- Follow Electron security best practices
- Implement proper IPC communication patterns
- Handle platform-specific functionality (macOS, Windows, Linux)
- Implement auto-updates and version management

### Security Considerations

- Never commit sensitive information (API keys, tokens, passwords)
- Use environment variables only for non-secret configuration.
- Encrypt stored credentials with Electron `safeStorage` or another OS-backed secret store.
- Validate and sanitize all inputs
- Follow best practices for desktop app distribution

## GitHub & Automation Standards

These rules apply specifically to files in `.github/*` (workflows, templates, and documentation).

### Quality Gates (MANDATORY)

Before completing any change in `.github/`:

1. ✅ Run `markdownlint` validation (if .md file).
2. ✅ Ensure project standards are followed.
3. ✅ Verify contribution guidelines are up-to-date.
4. ✅ Check that automation maintains project standards.

### Templates and Workflows

- Ensure issue and pull request templates provide clear, actionable guidelines.
- Include project-specific troubleshooting sections in templates.
- Reference existing project documentation and standards.

### Documentation standards in .github/

- `.github/CONTRIBUTING.md` must include:
  - Electron development environment setup.
  - Build and testing procedures for desktop app.
  - Cross-platform compatibility guidelines.
  - Release packaging requirements.

### Automation and CI/CD

- Project workflows must include automated testing stages.
- Code quality checks must be integrated into CI/CD.
- Release automation must be properly configured.
- CI/CD should validate Electron app builds.

### Error Prevention

- NEVER generate markdown that violates line length or formatting rules.
- ALWAYS cross-reference with existing project practices before making changes.
- ENSURE all links and references are valid and current.
- VALIDATE that new requirements don't conflict with established workflows.
