# SkillSync Feature Checklist

## Phase 1: Tweak Existing Features

### 1.1 Fix Syllabus Selection (Chapter-Level)
- [ ] Add `subtopics` array to each Topic in catalogue.ts
- [ ] Update Topic type in types.ts to include `subtopics?: string[]`
- [ ] Redesign Checklist.tsx: clicking a topic opens a dropdown showing all subtopics
- [ ] User can check specific subtopics they've learned
- [ ] Remaining hours calculated based on unselected subtopics
- [ ] If ALL subtopics checked → level = "advanced" (topic skipped from plan)
- [ ] If SOME checked → level = "working" (partial hours)
- [ ] If NONE checked → level = basic or "gap"
- [ ] Update plan.ts to handle subtopic-level progress
- [ ] Test with DSA topic (should show individual DSA subtopics)

### 1.2 Resources Modal (DONE - just fixed)
- [x] Filter by target
- [x] Free/Paid tabs
- [x] Class Central link

### 1.3 Roadmap Tabs (DONE)
- [x] Roadmap | Resources | Weekly Schedule

### 1.4 Verify Counter + Recalibrate Still Work
- [ ] Quick smoke test after all changes

## Phase 2: New "What Do You Want to Do?" Screen
- [ ] New step after Landing: "Pick your task"
- [ ] Cards for: GitHub Analyzer, Skill Teller, Resume Scanner, Career Matcher, Full Roadmap (existing flow)
- [ ] Each card has icon + one-line description
- [ ] Clicking routes to that feature

## Phase 3: GitHub Analyzer
- [ ] Input: username OR repo URL (whichever is easier)
- [ ] Fetch: public repos via GitHub API (no auth, 60 req/hr)
- [ ] Analyze: languages, project types, commit activity, READMEs
- [ ] Output: "You're at this level" + "Build X next" (succession, not random)
- [ ] Show project progression timeline
- [ ] Suggest next project with reasoning

## Phase 4: Skill Teller
- [ ] 5 boxes: type/select a skill each
- [ ] + button to add more boxes
- [ ] Find relations between skills (client-side knowledge graph)
- [ ] Output: "Learn X + your skills = Job Y" (top 1)
- [ ] Secondary: "2 more skills = another job"
- [ ] Direction for random skills learned

## Phase 5: Resume Scanner
- [ ] Input options: file upload (.pdf/.docx), paste text, LinkedIn URL, GitHub profile
- [ ] Parse skills from resume
- [ ] Match against current job market / targets
- [ ] Suggest: most efficient next skill to learn
- [ ] Show "you're close to" targets

## Phase 6: Career Matcher
- [ ] Simple questions (optional answers):
  - Current job role
  - Tech stack you use
  - What you like about your work
  - What you'd change
- [ ] All answers skippable
- [ ] Output: priority skill list based on current stack
- [ ] "To upskill / raise pay, start with X"

## Build Order (Sequence)
1. 1.1 Syllabus fix (highest priority - it's a bug)
2. 2. What-do-you-want-to-do screen
3. 3. GitHub Analyzer (most visually impressive)
4. 4. Skill Teller (high value)
5. 5. Resume Scanner
6. 6. Career Matcher
7. 1.4 Final smoke test
