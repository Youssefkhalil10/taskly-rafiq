## Weekly Submission — Week [2]

### 1. Submission Summary

- Implemented authentication features using Supabase
- Built the main application layout with Navbar, Sidebar, and mobile navigation
- Added reusable UI components and form validation.

### 2. Completed Tasks

| Task ID | Task title                                  | Status    |
| ------- | ------------------------------------------- | --------- |
| TASK-01 | [Sign-Up]                                   | Completed |
| TASK-02 | [Log-In]                                    | Completed |
| TASK-03 | [Layout-Navbar,Sidebar & Mobile Navigation] | Completed |

### 3. Task Demonstrations — Jam.dev

Add one Jam.dev recording for every completed task. Each recording should show the feature working, the main user flow, and relevant edge cases.
https://chromewebstore.google.com/detail/jam/iohjgamcilhbgmhbnllfolmkmmekfmci

| Task ID | Task title                                  | Jam.dev recording                                        |
| ------- | ------------------------------------------- | -------------------------------------------------------- |
| TASK-01 | [Sign-Up]                                   | [https://jam.dev/c/8dbb2664-25ae-4d73-bd1f-1276010cf086] |
| TASK-02 | [Log-In]                                    | [https://jam.dev/c/e6c11740-1438-4455-8260-1d31dae638c8] |
| TASK-03 | [Layout-Navbar,Sidebar & Mobile Navigation] | [https://jam.dev/c/f8301614-738f-41ed-aad2-1e3f6067a7e7] |

**Recording checklist**

- [ ] Every completed task has its own Jam.dev recording.
- [ ] The recording demonstrates the actual implementation, not just code.
- [ ] Main user flows and relevant edge cases are demonstrated.
- [ ] No credentials, API keys, personal data, or secrets are visible.

### 4. Implementation Details

**Main Components & Features**

- Implemented authentication pages including Sign Up, Login, Forgot Password, and Reset Password.
- Built the main application layout using Navbar and Sidebar components.
- Added user information display in the Navbar using Supabase user metadata.
- Implemented Logout functionality.

**Technical Decisions**

- Used Supabase Authentication for user registration, login, and session management.
- Used React Hook Form and Zod for form handling and validation.
- Followed Next.js App Router conventions.
- Organized the codebase using a feature-based folder structure.

**Reusable Components & Patterns**

- Created shared Input and Button components.
- Built a reusable Password Field with show/hide functionality.
- Used a shared Auth Template across authentication pages.
- Separated shared UI components from feature-specific components.

**Trade-offs**

- Adopted a feature-based architecture to improve maintainability and scalability, despite introducing additional folders and files.

### 5. Testing & Validation

Explain how you tested the implementation. Mention any scenarios that need special attention.

- [ ] All submitted tasks were tested manually.
- [ ] Main user flows work as expected.
- [ ] Relevant edge cases were tested.
- [ ] Responsive behavior was checked where applicable.
- [ ] API success, loading, empty, and error states were checked where applicable.
- [ ] Browser console has no unexpected errors or React warnings.
- [ ] Network tab has no unexpected failed requests.

### 6. Pre-submission Checklist

**Code quality**

- [ ] Lint command passes.
- [ ] TypeScript/type checks pass.
- [ ] No unused imports or variables.
- [ ] Code follows the project's conventions.
- [ ] No unnecessary duplication or unrelated refactoring.

**Build & stability**

- [ ] Production build completes successfully.
- [ ] No known runtime errors.
- [ ] No unexpected browser console errors or warnings.

**Code cleanliness & security**

- [ ] No temporary hardcoded/mock data unless explicitly required by the task.
- [ ] No unnecessary `console.log` or debugging statements.
- [ ] No commented-out or dead code.
- [ ] No temporary files or unused assets.
- [ ] No exposed secrets, API keys, tokens, or credentials.

**Git & PR**

- [ ] All weekly tasks are included in this PR.
- [ ] No unrelated changes are included.
- [ ] Commit messages are meaningful.
- [ ] I reviewed the complete diff before requesting review.
- [ ] No merge conflicts remain with the target branch.

### 7. Challenges, Questions & Mentor Feedback

- **Challenges / blockers:** Faced difficulties understanding Supabase session management and cookie handling
- **Questions:** Is using Next.js Layouts for route protection the recommended approach?
- **Areas where I want feedback:** Suggestions for improving TypeScript usage and code quality

### 8. Self-review

I reviewed the implemented features and overall layout. Most of the implementation is working as expected.

One small detail remains in the mobile view: I still need to adjust the spacing between the Logout button and the other navigation icons.

Everything else is mostly complete and working as expected.

---

> By submitting this PR, I confirm that I reviewed the changes and that the checklist above accurately reflects the current state of my work.
> 
