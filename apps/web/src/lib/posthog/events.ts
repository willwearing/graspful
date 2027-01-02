import posthog from "posthog-js";
import { initPostHog } from "./client";

function isLoaded(): boolean {
  return typeof window !== "undefined" && posthog.__loaded;
}

// ── Auth ──────────────────────────────────────────────────────────────

export function trackAuthFormEvent(
  mode: "sign-in" | "sign-up",
  stage: "viewed" | "started" | "submitted" | "failed",
  brandId: string,
  failureStage?: "validation" | "authentication",
) {
  try {
    // The form effect can run before the provider's initialization effect.
    initPostHog();
    if (!isLoaded()) return;
    posthog.capture(`${mode.replace("-", "_")}_${stage}`, {
      method: "email",
      brand_id: brandId,
      ...(failureStage ? { failure_stage: failureStage } : {}),
    });
  } catch {
    // Telemetry must never prevent form submission or retry.
  }
}

export function trackSignUp(userId: string) {
  if (!isLoaded()) return;
  posthog.identify(userId);
  posthog.capture("sign_up", { method: "email" });
}

export function trackSignUpStarted(brandId: string) {
  if (!isLoaded()) return;
  posthog.capture("sign_up_started", {
    method: "email",
    brand_id: brandId,
  });
}

export function trackSignIn(userId: string) {
  if (!isLoaded()) return;
  posthog.identify(userId);
  posthog.capture("sign_in", { method: "email" });
}

export function resetPostHog() {
  if (!isLoaded()) return;
  posthog.reset();
}

// ── Errors ────────────────────────────────────────────────────────────

export function captureError(
  error: Error | string,
  source?: string,
  properties: Record<string, unknown> = {},
) {
  if (!isLoaded()) return;
  const exception = error instanceof Error ? error : new Error(error);
  posthog.captureException(exception, {
    ...(source ? { source } : {}),
    ...properties,
  });
}

// ── Course & Enrollment ───────────────────────────────────────────────

export function trackEnrollment(courseId: string, courseName: string) {
  if (!isLoaded()) return;
  posthog.capture("course_enrolled", {
    course_id: courseId,
    course_name: courseName,
  });
}

export function trackSubscription(plan: string, billingPeriod: string) {
  if (!isLoaded()) return;
  posthog.capture("subscription_started", {
    plan,
    billing_period: billingPeriod,
  });
}

// ── Diagnostic ────────────────────────────────────────────────────────

export function trackDiagnosticStarted(
  courseId: string,
  totalEstimated: number,
) {
  if (!isLoaded()) return;
  posthog.capture("diagnostic_started", {
    course_id: courseId,
    total_estimated: totalEstimated,
  });
}

export function trackDiagnosticQuestionAnswered(
  courseId: string,
  questionNumber: number,
  wasCorrect: boolean,
  wasSkipped: boolean,
  responseTimeMs: number,
) {
  if (!isLoaded()) return;
  posthog.capture("diagnostic_question_answered", {
    course_id: courseId,
    question_number: questionNumber,
    was_correct: wasCorrect,
    was_skipped: wasSkipped,
    response_time_ms: responseTimeMs,
  });
}

export function trackDiagnosticComplete(
  courseId: string,
  conceptsKnown: number,
  totalConcepts: number,
) {
  if (!isLoaded()) return;
  posthog.capture("diagnostic_completed", {
    course_id: courseId,
    concepts_known: conceptsKnown,
    total_concepts: totalConcepts,
  });
}

// ── Lesson ────────────────────────────────────────────────────────────

export function trackLessonStarted(
  courseId: string,
  conceptId: string,
  conceptName: string,
  totalKPs: number,
) {
  if (!isLoaded()) return;
  posthog.capture("lesson_started", {
    course_id: courseId,
    concept_id: conceptId,
    concept_name: conceptName,
    total_knowledge_points: totalKPs,
  });
}

export function trackLessonPracticeAnswered(
  conceptId: string,
  problemId: string,
  wasCorrect: boolean,
  responseTimeMs: number,
) {
  if (!isLoaded()) return;
  posthog.capture("lesson_practice_answered", {
    concept_id: conceptId,
    problem_id: problemId,
    was_correct: wasCorrect,
    response_time_ms: responseTimeMs,
  });
}

export function trackLessonAudioPlayed(conceptId: string, kpSlug: string) {
  if (!isLoaded()) return;
  posthog.capture("lesson_audio_played", {
    concept_id: conceptId,
    kp_slug: kpSlug,
  });
}

export function trackLessonComplete(
  conceptId: string,
  conceptName: string,
  durationSeconds: number,
) {
  if (!isLoaded()) return;
  posthog.capture("lesson_completed", {
    concept_id: conceptId,
    concept_name: conceptName,
    duration_seconds: durationSeconds,
  });
}

// ── Quiz ──────────────────────────────────────────────────────────────

export function trackQuizStarted(
  quizId: string,
  totalProblems: number,
  timeLimitMs: number,
) {
  if (!isLoaded()) return;
  posthog.capture("quiz_started", {
    quiz_id: quizId,
    total_problems: totalProblems,
    time_limit_ms: timeLimitMs,
  });
}

export function trackQuizQuestionAnswered(
  quizId: string,
  questionIndex: number,
  responseTimeMs: number,
) {
  if (!isLoaded()) return;
  posthog.capture("quiz_question_answered", {
    quiz_id: quizId,
    question_index: questionIndex,
    response_time_ms: responseTimeMs,
  });
}

export function trackQuizComplete(
  conceptId: string,
  passed: boolean,
  score: number,
) {
  if (!isLoaded()) return;
  posthog.capture("quiz_completed", {
    concept_id: conceptId,
    passed,
    score,
  });
}

// ── Review ────────────────────────────────────────────────────────────

export function trackReviewStarted(
  conceptId: string,
  totalProblems: number,
) {
  if (!isLoaded()) return;
  posthog.capture("review_started", {
    concept_id: conceptId,
    total_problems: totalProblems,
  });
}

export function trackReviewProblemAnswered(
  conceptId: string,
  problemId: string,
  wasCorrect: boolean,
  responseTimeMs: number,
) {
  if (!isLoaded()) return;
  posthog.capture("review_problem_answered", {
    concept_id: conceptId,
    problem_id: problemId,
    was_correct: wasCorrect,
    response_time_ms: responseTimeMs,
  });
}

export function trackReviewCompleted(
  conceptId: string,
  passed: boolean,
  score: number,
) {
  if (!isLoaded()) return;
  posthog.capture("review_completed", {
    concept_id: conceptId,
    passed,
    score,
  });
}

// ── Section Exam ──────────────────────────────────────────────────────

export function trackSectionExamStarted(
  sectionId: string,
  totalProblems: number,
  timeLimitMs: number,
) {
  if (!isLoaded()) return;
  posthog.capture("section_exam_started", {
    section_id: sectionId,
    total_problems: totalProblems,
    time_limit_ms: timeLimitMs,
  });
}

export function trackSectionExamQuestionAnswered(
  sectionId: string,
  questionIndex: number,
  responseTimeMs: number,
) {
  if (!isLoaded()) return;
  posthog.capture("section_exam_question_answered", {
    section_id: sectionId,
    question_index: questionIndex,
    response_time_ms: responseTimeMs,
  });
}

export function trackSectionExamCompleted(
  sectionId: string,
  passed: boolean,
  score: number,
) {
  if (!isLoaded()) return;
  posthog.capture("section_exam_completed", {
    section_id: sectionId,
    passed,
    score,
  });
}

// ── Enrollment & Discovery ───────────────────────────────────────────

export function trackAcademyEnrolled(academyId: string, academyName: string) {
  if (!isLoaded()) return;
  posthog.capture("academy_enrolled", {
    academy_id: academyId,
    academy_name: academyName,
  });
}

export function trackAcademyViewed(academyId: string, academyName: string) {
  if (!isLoaded()) return;
  posthog.capture("academy_viewed", {
    academy_id: academyId,
    academy_name: academyName,
  });
}

export function trackCourseBrowsed(courseId: string, courseName: string) {
  if (!isLoaded()) return;
  posthog.capture("course_browsed", {
    course_id: courseId,
    course_name: courseName,
  });
}

// ── Abandonment ──────────────────────────────────────────────────────

export function trackDiagnosticAbandoned(
  courseId: string,
  questionNumber: number,
  totalEstimated: number,
) {
  if (!isLoaded()) return;
  posthog.capture("diagnostic_abandoned", {
    course_id: courseId,
    question_number: questionNumber,
    total_estimated: totalEstimated,
  });
}

export function trackLessonAbandoned(
  courseId: string,
  conceptId: string,
  conceptName: string,
  currentKP: number,
  totalKPs: number,
  phase: string,
  durationSeconds: number,
) {
  if (!isLoaded()) return;
  posthog.capture("lesson_abandoned", {
    course_id: courseId,
    concept_id: conceptId,
    concept_name: conceptName,
    current_kp: currentKP,
    total_kps: totalKPs,
    phase,
    duration_seconds: durationSeconds,
  });
}

export function trackQuizTimedOut(
  quizId: string,
  answeredCount: number,
  totalProblems: number,
) {
  if (!isLoaded()) return;
  posthog.capture("quiz_timed_out", {
    quiz_id: quizId,
    answered_count: answeredCount,
    total_problems: totalProblems,
  });
}

// ── Engagement Milestones ────────────────────────────────────────────

export function trackFirstLessonCompleted(courseId: string, conceptId: string) {
  if (!isLoaded()) return;
  posthog.capture("first_lesson_completed", {
    course_id: courseId,
    concept_id: conceptId,
  });
}

export function trackMasteryAchieved(courseId: string, conceptId: string, conceptName: string) {
  if (!isLoaded()) return;
  posthog.capture("mastery_achieved", {
    course_id: courseId,
    concept_id: conceptId,
    concept_name: conceptName,
  });
}

export function trackStreakMilestone(streakDays: number) {
  if (!isLoaded()) return;
  posthog.capture("streak_milestone", {
    streak_days: streakDays,
  });
}

export function trackDailyXPCapReached(totalXP: number) {
  if (!isLoaded()) return;
  posthog.capture("daily_xp_cap_reached", {
    total_xp: totalXP,
  });
}

// ── Billing ──────────────────────────────────────────────────────────

export function trackCheckoutInitiated(plan: string) {
  if (!isLoaded()) return;
  posthog.capture("checkout_initiated", { plan });
}

export function trackBillingPortalOpened() {
  if (!isLoaded()) return;
  posthog.capture("billing_portal_opened");
}

// ── Navigation ────────────────────────────────────────────────────────

export function trackStudyTaskDispatched(
  courseId: string,
  taskType: string,
) {
  if (!isLoaded()) return;
  posthog.capture("study_task_dispatched", {
    course_id: courseId,
    task_type: taskType,
  });
}

// ── Landing Page ─────────────────────────────────────────────────────

export type LandingCtaLocation =
    | "header"
    | "hero"
    | "pricing_free"
    | "pricing_creator"
    | "pricing_quickstart"
    | "pricing_agents"
    | "product_proof_primary"
    | "product_proof_details"
    | "seo_pillar_primary"
    | "seo_pillar_guide"
    | "seo_pillar_bottom"
    | "blog_post_primary"
    | "blog_post_secondary"
    | "blog_post_signup"
    | "docs_api_key"
    | "docs_next_step"
    | "bottom"
    | "footer";

export function trackLandingCtaClick(
  location: LandingCtaLocation,
  brandId: string,
  destination: string,
) {
  if (!isLoaded()) return;
  posthog.capture("landing_cta_clicked", {
    location,
    brand_id: brandId,
    destination,
    page: window.location.pathname,
  });
}

export function trackLandingPricingToggle(
  interval: "month" | "year",
  brandId: string,
) {
  if (!isLoaded()) return;
  posthog.capture("landing_pricing_toggle", {
    interval,
    brand_id: brandId,
  });
}

export function trackLandingScrollDepth(
  depth: 25 | 50 | 75 | 100,
  brandId: string,
) {
  if (!isLoaded()) return;
  posthog.capture("landing_scroll_depth", {
    depth_percent: depth,
    brand_id: brandId,
  });
}

export function trackDocsCodeCopied(title?: string, language?: string) {
  if (!isLoaded()) return;
  posthog.capture("docs_code_copied", {
    ...(title ? { title } : {}),
    ...(language ? { language } : {}),
  });
}
