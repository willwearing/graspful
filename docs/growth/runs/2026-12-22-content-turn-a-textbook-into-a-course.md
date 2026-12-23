# Content brief: turn a textbook into a course with Claude (exp-040)

Date: 2026-12-22. Track: content. Queue item #27.

## Question
How do I turn a textbook into a course with Claude?

## Demand
- r/ClaudeAI ask, Dec 17, 2026 (16 comments): guided, structured learning from two software books.
- People Also Ask (Dec 22): "Can you upload a textbook to Claude?", "How to turn Claude into a tutor?", "Can ChatGPT create a course for me?"
- No keyword volume checked.

## Google top 10 (Serper, US, Dec 22)
- "how to turn a textbook into a course with claude": Facebook group posts and YouTube videos on turning a book into a Claude skill, two r/ClaudeAI threads, YouTube PDF and ebook tutorials. No course method.
- "turn a book into an online course with ai": Coursebox, Heights and Knola videos, deelan.ai, Thinkific (book to course, not AI), contentsparks.com, zenler.com.

## Gap
No result says that page order and prerequisite order differ, or shows it. Unique parts: a real public domain chapter (Strunk, The Elements of Style, chapter II) whose own cross-references form two prerequisite cycles, the concept the book assumes and never teaches, and real CLI output for three versions.

## Claims checked
- Chapter facts counted from the Project Gutenberg text (eBook 37134): 7 rules, about 2,000 words, "clause" 24 times with no definition, Rule 3 refers to Rules 4, 5, 6, 7, 16 and 18, Rule 4 to Rule 5, Rule 5 to Rule 4, Rule 6 names Rules 3 to 6.
- Real output from published @graspful/cli 0.3.0: chapter-order.yaml (2 cycles, review 5/10), chapter-chain.yaml (valid, depth 7), course.yaml (8 concepts, 9 KPs, 27 problems, depth 3, 10/10).
- Claude app PDF limits: support.claude.com article 8241126, read Dec 22. Claude Code PDF ranges: code.claude.com/docs/en/tools-reference, read Dec 22.
- Copyright line: copyright.gov/help/faq/faq-protect.html, read Dec 22.
- No invite-only access: same gap stated in /blog/free-training-platform-for-a-small-team.
- 3+ questions, 2+ levels, worked examples, cycle check: packages/shared/src/quality-gate.ts.
