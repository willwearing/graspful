# Content brief: check AI-generated quiz questions (exp-045)

Date: 2026-12-29 run, shipped 2026-12-30. Track: content. Queue item #32 (new, signal-backed).

## Question
How do I check AI-generated quiz questions before I use them?

## Demand
- r/studytips thread, Dec 2026: 473 AI-written questions, always picking the longest option scores 47%.
- r/Professors thread on AI-written test questions, 92 comments the same week.
- Serpstat (Dec 30): "how to make multiple choice questions" 1300/mo (difficulty 36), "quiz generator multiple choice" 2400/mo (23). No volume pulled for the exact phrase.

## Google results (Serper, US, Dec 30), "AI generated quiz questions quality how to check"
Small vendor checklists: wizidoo, rayquiz, wgulabs, formhug, thetawave, subschool, quizflowlabs. rayquiz mentions answer length and letter position as advice. The two we opened (rayquiz, wizidoo) have no script and no measured data.

## Gap
A script the reader can run, plus our own results, including a course that passed our review 10/10 and still gives its answers away.

## Data
Every `multiple_choice` and `scenario` problem in six course files under content/, exported to CSV and run through the script in the post. Ties for longest are split.
- posthog-use-case-selling (Sales): 60 questions, 92%, B 78%, review 10/10
- ab-nfpa-1001-firefighter-i: 65, 85%, B 82%
- posthog-tam-onboarding: 231, 62%
- electrical-nec: 120, 36%, B 45%
- posthog-data-model: 252, 25%
- data-models: 75, 7%
- Table rule: every file with 60 or more four-option questions. Left out: posthog-ingestion-pipeline (49), data-pipelines (55, 34%), and four files with under 20 questions.

## Sources read
- Reddit post 1yt245z (full text): 473 questions, 47%; 71 more with "same length" instruction, 52%.
- PubMed 27681933 (abstract): 1,925 items, longest response is correct among the most common flaws.
- PubMed 41407519 (abstract): flaws in 56% of ChatGPT items, 27% of faculty items.

## Claims checked
- Review scores: published @graspful/cli 0.3.0.
- No option length or position check: packages/shared/src/quality-gate.ts.
- Options shown in file order: components/app/problems/multiple-choice.tsx and scenario.tsx map options directly; no option shuffle in backend or web.
- Two in a row: backend/src/assessment/kp-remediation-selector.ts. 0.92 x 0.92 = 0.85.
