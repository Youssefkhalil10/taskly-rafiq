## Weekly Submission — Week [6]

### 1. Submission Summary

- Implement Pagenation for Project Epics
- Impolement Search Functionality for Project Epics
- Display Epic Details Popup
- Task Board View- Empty State

### 2. Completed Tasks

| Task ID | Task title                                          | Status    |
| ------- | --------------------------------------------------- | --------- |
| TASK-01 | [ Implement Pagenation for Project Epics            |
| ]       | Completed                                           |
| TASK-02 | [Impolement Search Functionality for Project Epics] | Completed |
| TASK-03 | [Display Epic Details Popup]                        | Completed |
| TASK-04 | [Task Board View- Empty State]                      | Completed |

### 3. Task Demonstrations — Jam.dev

Add one Jam.dev recording for every completed task. Each recording should show the feature working, the main user flow, and relevant edge cases.
https://chromewebstore.google.com/detail/jam/iohjgamcilhbgmhbnllfolmkmmekfmci

| Task ID | Task title                                               | Jam.dev recording                                        |
| ------- | -------------------------------------------------------- | -------------------------------------------------------- |
| TASK-01 | [ Implement Pagenation for Project Epics                 |
| ]       | [https://jam.dev/c/797a4025-35cb-47e1-9e89-71d8794ae630] |
| TASK-02 | [Impolement Search Functionality for Project Epics]      | [https://jam.dev/c/797a4025-35cb-47e1-9e89-71d8794ae630] |
| TASK-03 | [Display Epic Details Popup]                             | [https://jam.dev/c/67b89bd4-34bb-458e-b693-9756949e0f53] |
| TASK-04 | [Task Board View- Empty State]                           | [https://jam.dev/c/6f91c903-9a04-4e1b-9822-6d9ac7ae128c] |

**Recording checklist**

- [ ] Every completed task has its own Jam.dev recording.
- [ ] The recording demonstrates the actual implementation, not just code.
- [ ] Main user flows and relevant edge cases are demonstrated.
- [ ] No credentials, API keys, personal data, or secrets are visible.

### 4. Implementation Details

**Main Components & Features**

- Implemented ProjectList pages and Create New Project Page
- Handle Error Form in Create New Page and add Toast for success.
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
- **Questions:** The Error Network Icon there is a problem in a path , render error every time i use it so this line of code comment it.
- **Areas where I want feedback:** Suggestions for improving TypeScript usage and code quality

### 8. Self-review

I reviewed the implemented features and overall layout. Most of the implementation is working as expected.

---

> By submitting this PR, I confirm that I reviewed the changes and that the checklist above accurately reflects the current state of my work.
