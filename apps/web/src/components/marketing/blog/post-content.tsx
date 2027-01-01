import type { ComponentType } from "react";
import { HowToCreateRoleBasedTraining } from "./posts/how-to-create-role-based-training";
import { CheckAiGeneratedQuizQuestions } from "./posts/check-ai-generated-quiz-questions";
import { WhyEmployeesForgetTraining } from "./posts/why-employees-forget-training";
import { TurnATextbookIntoACourseWithClaude } from "./posts/turn-a-textbook-into-a-course-with-claude";
import { TurnAPowerpointIntoAnOnlineCourse } from "./posts/turn-a-powerpoint-into-an-online-course";
import { TurnYoutubeVideosIntoACourse } from "./posts/turn-youtube-videos-into-a-course";
import { DesignAMasteryLearningCourse } from "./posts/design-a-mastery-learning-course";
import { HowToCreateAMicrolearningCourse } from "./posts/how-to-create-a-microlearning-course";
import { AddAPreAssessmentToAnOnlineCourse } from "./posts/add-a-pre-assessment-to-an-online-course";
import { ClaudeCodeCourseGenerator } from "./posts/claude-code-course-generator";
import { BestAiToolForCreatingCourseContent } from "./posts/best-ai-tool-for-creating-course-content";
import { FreeTrainingPlatformForASmallTeam } from "./posts/free-training-platform-for-a-small-team";
import { CanChatgptCreateACourse } from "./posts/can-chatgpt-create-a-course";
import { CanNotebooklmCreateACourse } from "./posts/can-notebooklm-create-a-course";
import { UpdateACourseWithoutLosingLearnerProgress } from "./posts/update-a-course-without-losing-learner-progress";
import { AddSpacedRepetitionToAnOnlineCourse } from "./posts/add-spaced-repetition-to-an-online-course";
import { TurnSopsIntoOnboardingTraining } from "./posts/turn-sops-into-onboarding-training";
import { AiGeneratedCourseQualityChecklist } from "./posts/ai-generated-course-quality-checklist";
import { HowToCreateAnExamPrepCourse } from "./posts/how-to-create-an-exam-prep-course";
import { HowToCreateAnAdaptiveLearningCourse } from "./posts/how-to-create-an-adaptive-learning-course";
import { GitBasedCourseAuthoring } from "./posts/git-based-course-authoring";
import { McpServersForCourseCreation } from "./posts/mcp-servers-for-course-creation";
import { TurnDocsIntoACourseWithClaudeCode } from "./posts/turn-docs-into-a-course-with-claude-code";

/** Body component for each blog post, keyed by slug in src/lib/blog/posts.ts. */
export const BLOG_POST_CONTENT: Record<string, ComponentType> = {
  "turn-docs-into-a-course-with-claude-code": TurnDocsIntoACourseWithClaudeCode,
  "ai-generated-course-quality-checklist": AiGeneratedCourseQualityChecklist,
  "add-spaced-repetition-to-an-online-course": AddSpacedRepetitionToAnOnlineCourse,
  "turn-sops-into-onboarding-training": TurnSopsIntoOnboardingTraining,
  "git-based-course-authoring": GitBasedCourseAuthoring,
  "mcp-servers-for-course-creation": McpServersForCourseCreation,
  "how-to-create-an-adaptive-learning-course": HowToCreateAnAdaptiveLearningCourse,
  "how-to-create-an-exam-prep-course": HowToCreateAnExamPrepCourse,
  "can-chatgpt-create-a-course": CanChatgptCreateACourse,
  "can-notebooklm-create-a-course": CanNotebooklmCreateACourse,
  "update-a-course-without-losing-learner-progress": UpdateACourseWithoutLosingLearnerProgress,
  "free-training-platform-for-a-small-team": FreeTrainingPlatformForASmallTeam,
  "claude-code-course-generator": ClaudeCodeCourseGenerator,
  "best-ai-tool-for-creating-course-content": BestAiToolForCreatingCourseContent,
  "add-a-pre-assessment-to-an-online-course": AddAPreAssessmentToAnOnlineCourse,
  "how-to-create-a-microlearning-course": HowToCreateAMicrolearningCourse,
  "design-a-mastery-learning-course": DesignAMasteryLearningCourse,
  "turn-youtube-videos-into-a-course": TurnYoutubeVideosIntoACourse,
  "turn-a-powerpoint-into-an-online-course": TurnAPowerpointIntoAnOnlineCourse,
  "turn-a-textbook-into-a-course-with-claude": TurnATextbookIntoACourseWithClaude,
  "why-employees-forget-training": WhyEmployeesForgetTraining,
  "check-ai-generated-quiz-questions": CheckAiGeneratedQuizQuestions,
  "how-to-create-role-based-training": HowToCreateRoleBasedTraining,
};
