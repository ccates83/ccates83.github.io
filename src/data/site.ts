// Single source for personal facts, résumé, working principles and the agent-setup arc.

export const person = {
  name: 'Connor Dos Santos Cates',
  fullName: 'Connor Dos Santos Cates',
  role: 'Senior Software Engineer',
  company: 'Read AI',
  location: 'Boston, MA',
  positioning: 'Engineer building with AI',
  bio: "Mobile engineer at Read AI. I build with Claude Code and Codex, and I put the rules in code so a model is only asked for the work that needs judgment.",
  email: 'cates.connor@gmail.com',
  links: {
    github: 'https://github.com/ccates83',
    linkedin: 'https://linkedin.com/in/connorcates',
    medium: 'https://medium.com/@connorcates',
  },
};

export const principles = [
  { title: 'Determinism beats orchestration.', body: 'Rules over data go in a script with tests. A model is called only for the step that needs judgment.' },
  { title: 'Code holds the dangerous powers.', body: 'Agents edit files in their own worktree. Only the orchestrating code pushes, opens pull requests or merges.' },
  { title: 'Verification over role-play.', body: 'No persona hand-offs. A change clears build, lint, types, tests, coverage and review, or it goes back with the evidence.' },
  { title: 'Tests first, then locked.', body: 'Acceptance tests are written before the code and protected by hash, so the agent that implements cannot edit them to pass.' },
  { title: 'Fail closed on model output.', body: 'A verdict that cannot be parsed can only make the result stricter. It never counts as an approval.' },
  { title: 'A different model reviews.', body: 'Claude Code writes and Codex reviews, so the review comes from a different provider than the code.' },
  { title: 'Escalate on evidence.', body: 'A step moves to a stronger model only after repeated, counted failures. Never by default.' },
  { title: 'Measure before and after.', body: 'Every model call goes on a ledger. A value nobody measured is recorded as unknown, never as zero.' },
  { title: 'Safety through revert, not approval.', body: 'Each autonomous change is one commit that can be reverted on its own.' },
];

export const eras = [
  { n: '1', title: 'Agent swarm', body: 'Persona agents coordinating through custom MCP servers.', dots: 24 },
  { n: '2', title: 'A vault for memory', body: 'An Obsidian vault becomes the shared memory every session reads.', dots: 16 },
  { n: '3', title: 'Watchers', body: 'One terminal per watcher, each waiting for work.', dots: 10 },
  { n: '4', title: 'Headless workers', body: 'Detached `claude -p` jobs that only a status script could see.', dots: 6 },
  { n: '5', title: 'Script-first', body: 'Rules over fetched data move into tested scripts.', dots: 3 },
  { n: '6', title: 'One dashboard', body: "Every remaining model run is a row in Claude Code's agent view.", dots: 1 },
  { n: '7', title: 'Ticket to pull request', body: 'A state machine walks each ticket through tests, code, gates and review. Claude Code writes, Codex reviews, code decides.', dots: 2, now: true },
];

export const jobs = [
  {
    when: 'Nov 2026 — Now',
    title: 'Senior Software Engineer, Mobile',
    org: 'Read AI',
    body: "Building Read AI's iOS and Android apps on the mobile engineering team, with agentic development in the daily workflow.",
    stack: ['Swift', 'iOS', 'Android', 'Claude Code', 'Codex', 'Agentic development'],
  },
  {
    when: 'Mar 2024 — Nov 2026',
    title: 'Senior Software Engineer',
    org: 'Vivint',
    body: 'Led mobile development on a major app re-architecture with user-driven information architecture and progressive rollout. Architected the networking and data-layer restructure. Led company-wide iOS standards for package versioning and data-layer practice, drove UX decisions with design, interviewed across iOS, Android and backend, and mentored junior engineers.',
    stack: ['Swift', 'SwiftUI', 'Combine', 'REST', 'SPM'],
  },
  {
    when: 'Apr 2022 — Mar 2024',
    title: 'Software Engineer II',
    org: 'Vivint',
    body: 'Led the iOS Modernization Team, moving a legacy codebase onto current Swift and iOS frameworks and raising coding standards. Contributed to architecture and application-layer design.',
    stack: ['Swift', 'Objective-C', 'SwiftUI', 'UIKit'],
  },
  {
    when: 'Jul 2021 — Apr 2022',
    title: 'Software Engineer I',
    org: 'Vivint',
    body: 'Built iOS features in Swift and Objective-C across the full development lifecycle.',
    stack: ['Swift', 'Objective-C', 'UIKit'],
  },
];

export const education = {
  degree: 'B.A. Computer Science',
  school: 'Hamilton College',
  body: "Departmental Honors, minor in Mathematics. NCAA student-athlete, three-time Dean's List, NESCAC All-Academic Team.",
};

export const skills = [
  { group: 'Languages', items: ['Swift', 'Objective-C', 'TypeScript', 'Python', 'SQL'] },
  { group: 'Apple', items: ['SwiftUI', 'UIKit', 'SwiftData', 'CloudKit', 'Combine', 'XCTest'] },
  { group: 'AI tooling', items: ['Claude Code', 'Codex', 'Headless agents', 'MCP', 'Verification gates', 'Evaluation & measurement'] },
  { group: 'Practice', items: ['Architecture', 'Mentoring', 'Technical interviewing', 'Standards'] },
];
