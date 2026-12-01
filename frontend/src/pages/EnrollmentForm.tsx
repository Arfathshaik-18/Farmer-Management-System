import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/Store/store";

import { ArrowLeft, CalendarDays, CheckCircle2, Save } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { getEnrollmentById } from "@/Slices/programFarmerSlice";
import {
    getFormTemplate,
    getQuestions,
    getOptions,
} from "@/Slices/formTemplateSlice";
import {
    getEnrollmentResponses,
    postEnrollmentResponses,
    clearEnrollmentResponses,
} from "@/Slices/enrollmentResponseSlice";

import type {
    FormQuestion,
    QuestionOption,
} from "@/Slices/formTemplateSlice";

type AnswerValue = string | number | string[];

type EnrollmentQuestion = FormQuestion & {
    formTemplateId?: number;
};

type EnrollmentOption = QuestionOption & {
    childQuestion?: EnrollmentQuestion | null;
};

const EnrollmentForm = () => {
    const { id } = useParams()
    const enrollment_id = Number(id);
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();

    const enrollmentId = Number(enrollment_id);

    const {
        enrollment,
        enrollmentLoading,
    } = useSelector((state: RootState) => state.programFarmers);

    const {
        template,
        questions,
        options,
        questionsLoading,
    } = useSelector((state: RootState) => state.formTemplate);

    const {
        responses,
        responsesLoading,
        responseError,
    } = useSelector((state: RootState) => state.enrollmentResponse);

    const [answers, setAnswers] = useState<Record<number, AnswerValue>>({});
    const [saving, setSaving] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    const [validationError, setValidationError] = useState("");

    // ========================================================
    // LOAD ENROLLMENT
    // ========================================================

    useEffect(() => {
        if (!Number.isFinite(enrollmentId) || enrollmentId <= 0) return;

        dispatch(getEnrollmentById(enrollmentId));
    }, [dispatch, enrollmentId]);

    // ========================================================
    // LOAD FORM TEMPLATE
    // ========================================================

    useEffect(() => {
        if (!enrollment?.program_id) return;

        dispatch(getFormTemplate(enrollment.program_id));
    }, [dispatch, enrollment?.program_id]);

    // ========================================================
    // LOAD QUESTIONS
    // ========================================================

    useEffect(() => {
        if (!template?.id) return;

        dispatch(getQuestions(template.id));
    }, [dispatch, template?.id]);

    // ========================================================
    // LOAD OPTIONS
    // ========================================================

    useEffect(() => {
    if (!questions.length) return;

        questions.forEach((question) => {
            if (
                question.questionType === "SINGLE_SELECT" ||
                question.questionType === "MULTIPLE_SELECT"
            ) {
                dispatch(getOptions(question.id));
            }
        });
    }, [dispatch, questions]);

    // ========================================================
    // LOAD EXISTING RESPONSES
    // ========================================================

    useEffect(() => {
        if (!Number.isFinite(enrollmentId) || enrollmentId <= 0) return;

        dispatch(getEnrollmentResponses(enrollmentId));

        return () => {
            dispatch(clearEnrollmentResponses());
        };
    }, [dispatch, enrollmentId]);

    // ========================================================
    // PUT EXISTING RESPONSES INTO LOCAL ANSWERS
    // ========================================================

    useEffect(() => {
        if (!responses?.length) return;

        const existingAnswers: Record<number, AnswerValue> = {};

        responses.forEach((response: any) => {
            const questionId = Number(response.formQuestion?.id);

            if (!questionId) return;

            existingAnswers[questionId] = response.answer;
        });

        setAnswers(existingAnswers);
    }, [responses]);
    // ========================================================
    // HELPERS
    // ========================================================

    const getQuestionOptions = (questionId: number): EnrollmentOption[] => {
        return (options[questionId] || []) as EnrollmentOption[];
    };

    /**
     * Returns the child questions that should currently be visible
     * for the given question.
     *
     * Conditional questions are currently supported through
     * QuestionOption -> childQuestion, therefore SINGLE_SELECT and
     * MULTIPLE_SELECT are the supported conditional types.
     */
    const getChildQuestions = (
        question: EnrollmentQuestion,
        currentAnswers: Record<number, AnswerValue> = answers
    ): EnrollmentQuestion[] => {
        const answer = currentAnswers[question.id];

        if (
            answer === undefined ||
            answer === null ||
            answer === ""
        ) {
            return [];
        }

        const questionOptions = getQuestionOptions(question.id);

        if (question.questionType === "SINGLE_SELECT") {
            const selectedOption = questionOptions.find(
                (option) => option.option === String(answer)
            );

            if (selectedOption?.childQuestion) {
                return [selectedOption.childQuestion];
            }

            return [];
        }

        if (question.questionType === "MULTIPLE_SELECT") {
            const selectedValues = Array.isArray(answer)
                ? answer
                : [];

            const childQuestions = questionOptions
                .filter(
                    (option) =>
                        selectedValues.includes(option.option) &&
                        option.childQuestion
                )
                .map((option) => option.childQuestion!)
                .filter(Boolean);

            // Prevent the same child from rendering twice if two selected
            // options point to the same child question.
            const uniqueChildren = new Map<number, EnrollmentQuestion>();

            childQuestions.forEach((childQuestion) => {
                uniqueChildren.set(childQuestion.id, childQuestion);
            });

            return Array.from(uniqueChildren.values()).sort(
                (a, b) => a.displayOrder - b.displayOrder
            );
        }

        return [];
    };

    // ========================================================
    // ROOT QUESTIONS
    // ========================================================

    const rootQuestions = useMemo(() => {
        const allOptions = Object.values(options).flat() as EnrollmentOption[];

        return questions
            .filter((question) => {
                const isChildQuestion = allOptions.some(
                    (option) => option.childQuestion?.id === question.id
                );

                return !isChildQuestion;
            })
            .slice()
            .sort((a, b) => a.displayOrder - b.displayOrder);
    }, [options, questions]);

    // ========================================================
    // GET ALL VISIBLE QUESTIONS
    // ========================================================

    const getVisibleQuestions = (
        currentAnswers: Record<number, AnswerValue> = answers
    ): EnrollmentQuestion[] => {
        const visibleQuestions: EnrollmentQuestion[] = [];
        const visited = new Set<number>();

        const walk = (question: EnrollmentQuestion) => {
            if (visited.has(question.id)) return;

            visited.add(question.id);
            visibleQuestions.push(question);

            const children = getChildQuestions(question, currentAnswers);

            children.forEach((childQuestion) => {
                walk(childQuestion);
            });
        };

        rootQuestions.forEach((question) => {
            walk(question);
        });

        return visibleQuestions;
    };

    // ========================================================
    // REMOVE ANSWERS THAT ARE NO LONGER RELEVANT
    // ========================================================

    const cleanHiddenAnswers = (
        currentAnswers: Record<number, AnswerValue>
    ) => {
        const visibleQuestions = getVisibleQuestions(currentAnswers);
        const visibleIds = new Set(
            visibleQuestions.map((question) => question.id)
        );

        const cleanedAnswers: Record<number, AnswerValue> = {};

        Object.entries(currentAnswers).forEach(([questionId, answer]) => {
            if (visibleIds.has(Number(questionId))) {
                cleanedAnswers[Number(questionId)] = answer;
            }
        });

        return cleanedAnswers;
    };

    // ========================================================
    // ANSWER CHANGE
    // ========================================================

    const handleAnswerChange = (
        questionId: number,
        value: AnswerValue
    ) => {
        setAnswers((previous) => {
            const nextAnswers = {
                ...previous,
                [questionId]: value,
            };

            return cleanHiddenAnswers(nextAnswers);
        });

        setValidationError("");
        setSuccessMessage("");
    };

    // ========================================================
    // MULTIPLE SELECT
    // ========================================================

    const handleMultipleSelect = (
        questionId: number,
        option: string
    ) => {
        const currentValue = answers[questionId];
        const currentValues = Array.isArray(currentValue)
            ? currentValue
            : [];

        const nextValues = currentValues.includes(option)
            ? currentValues.filter((value) => value !== option)
            : [...currentValues, option];

        handleAnswerChange(questionId, nextValues);
    };

    // ========================================================
    // VALIDATION
    // ========================================================

    const validateAnswers = () => {
        const visibleQuestions = getVisibleQuestions();

        for (const question of visibleQuestions) {
            if (!question.required) continue;

            const answer = answers[question.id];

            const isEmpty =
                answer === undefined ||
                answer === null ||
                answer === "" ||
                (Array.isArray(answer) && answer.length === 0);

            if (isEmpty) {
                return `Please answer: ${question.question}`;
            }
        }

        return null;
    };

    // ========================================================
    // SAVE ANSWERS
    // ========================================================

    const handleSubmit = async () => {
        setValidationError("");
        setSuccessMessage("");

        const error = validateAnswers();

        if (error) {
            setValidationError(error);
            return;
        }

        if (!Number.isFinite(enrollmentId) || enrollmentId <= 0) {
            setValidationError("Invalid enrollment ID.");
            return;
        }

        const visibleQuestions = getVisibleQuestions();
        const visibleIds = new Set(
            visibleQuestions.map((question) => question.id)
        );

        const answerPayload = visibleQuestions
            .filter((question) => {
                return (
                    visibleIds.has(question.id) &&
                    answers[question.id] !== undefined
                );
            })
            .map((question) => ({
                question_id: question.id,
                answer: answers[question.id],
            }));

        try {
            setSaving(true);

            await dispatch(
                postEnrollmentResponses({
                    enrollment_id: enrollmentId,
                    answers: answerPayload,
                })
            ).unwrap();

            await dispatch(
                getEnrollmentResponses(enrollmentId)
            ).unwrap();

            setSuccessMessage("Enrollment responses saved successfully.");
        } catch (error: any) {
            setValidationError(
                error?.message ||
                error ||
                "Failed to save enrollment responses."
            );
        } finally {
            setSaving(false);
        }
    };

    // ========================================================
    // RENDER QUESTION INPUT
    // ========================================================

    const renderQuestionInput = (
        question: EnrollmentQuestion
    ): ReactNode => {
        const answer = answers[question.id];

        switch (question.questionType) {
            case "TEXT":
                return (
                    <Textarea
                        value={typeof answer === "string" ? answer : ""}
                        onChange={(event) =>
                            handleAnswerChange(
                                question.id,
                                event.target.value
                            )
                        }
                        placeholder="Enter your answer"
                        className="min-h-24"
                    />
                );

            case "NUMBER":
                return (
                    <Input
                        type="number"
                        value={
                            answer !== undefined &&
                                !Array.isArray(answer)
                                ? String(answer)
                                : ""
                        }
                        onChange={(event) => {
                            const value = event.target.value;

                            handleAnswerChange(
                                question.id,
                                value === "" ? "" : Number(value)
                            );
                        }}
                        placeholder="Enter a number"
                        className="h-11"
                    />
                );

            case "YES_NO":
                return (
                    <div className="flex flex-wrap gap-3">
                        {["Yes", "No"].map((value) => {
                            const selected = answer === value;

                            return (
                                <Button
                                    key={value}
                                    type="button"
                                    variant={
                                        selected
                                            ? "default"
                                            : "outline"
                                    }
                                    onClick={() =>
                                        handleAnswerChange(
                                            question.id,
                                            value
                                        )
                                    }
                                >
                                    {value}
                                </Button>
                            );
                        })}
                    </div>
                );

            case "SINGLE_SELECT": {
                const questionOptions = getQuestionOptions(question.id)
                    .slice()
                    .sort(
                        (a, b) =>
                            a.displayOrder - b.displayOrder
                    );

                return (
                    <div className="space-y-2">
                        {questionOptions.map((option) => {
                            const selected =
                                answer === option.option;

                            return (
                                <Button
                                    key={option.id}
                                    type="button"
                                    variant={
                                        selected
                                            ? "default"
                                            : "outline"
                                    }
                                    className="w-full justify-start"
                                    onClick={() =>
                                        handleAnswerChange(
                                            question.id,
                                            option.option
                                        )
                                    }
                                >
                                    {option.option}
                                </Button>
                            );
                        })}

                        {!questionOptions.length && (
                            <p className="text-sm text-muted-foreground">
                                No options configured for this question.
                            </p>
                        )}
                    </div>
                );
            }

            case "MULTIPLE_SELECT": {
                const selectedValues = Array.isArray(answer)
                    ? answer
                    : [];

                const questionOptions = getQuestionOptions(question.id)
                    .slice()
                    .sort(
                        (a, b) =>
                            a.displayOrder - b.displayOrder
                    );

                return (
                    <div className="space-y-2">
                        {questionOptions.map((option) => {
                            const selected = selectedValues.includes(
                                option.option
                            );

                            return (
                                <Button
                                    key={option.id}
                                    type="button"
                                    variant={
                                        selected
                                            ? "default"
                                            : "outline"
                                    }
                                    className="w-full justify-start"
                                    onClick={() =>
                                        handleMultipleSelect(
                                            question.id,
                                            option.option
                                        )
                                    }
                                >
                                    {selected ? "✓ " : ""}
                                    {option.option}
                                </Button>
                            );
                        })}

                        {!questionOptions.length && (
                            <p className="text-sm text-muted-foreground">
                                No options configured for this question.
                            </p>
                        )}
                    </div>
                );
            }

            case "DATE":
                return (
                    <div className="relative">
                        <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            type="date"
                            value={
                                typeof answer === "string"
                                    ? answer
                                    : ""
                            }
                            onChange={(event) =>
                                handleAnswerChange(
                                    question.id,
                                    event.target.value
                                )
                            }
                            className="h-11 pl-10"
                        />
                    </div>
                );

            default:
                return (
                    <p className="text-sm text-destructive">
                        Unsupported question type.
                    </p>
                );
        }
    };

    // ========================================================
    // RECURSIVE QUESTION TREE
    // ========================================================

    const renderQuestionTree = (
        question: EnrollmentQuestion,
        index?: number,
        depth = 0
    ): ReactNode => {
        const childQuestions = getChildQuestions(question);

        return (
            <div
                key={question.id}
                className={
                    depth === 0
                        ? "border-b p-6 last:border-b-0"
                        : "mt-5 rounded-xl border bg-muted/20 p-5"
                }
            >
                <div className="mb-4 flex gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold text-muted-foreground">
                        {index !== undefined
                            ? String(index + 1).padStart(2, "0")
                            : "↳"}
                    </div>

                    <div className="pt-1">
                        <Label className="text-sm font-medium leading-6">
                            {question.question}
                            {question.required && (
                                <span className="ml-1 text-destructive">
                                    *
                                </span>
                            )}
                        </Label>
                    </div>
                </div>

                <div className="ml-12 max-w-xl">
                    {renderQuestionInput(question)}
                </div>

                {childQuestions.length > 0 && (
                    <div className="ml-8 border-l-2 pl-5">
                        {childQuestions.map((childQuestion) =>
                            renderQuestionTree(
                                childQuestion,
                                undefined,
                                depth + 1
                            )
                        )}
                    </div>
                )}
            </div>
        );
    };

    // ========================================================
    // LOADING
    // ========================================================

    if (
        enrollmentLoading ||
        questionsLoading ||
        responsesLoading
    ) {
        return (
            <div className="min-h-screen bg-muted/20 p-20 ml-44">
                <div className="mx-auto max-w-5xl px-6 py-8">
                    <Card>
                        <CardContent className="p-8">
                            <div className="animate-pulse space-y-4">
                                <div className="h-6 w-64 rounded bg-muted" />
                                <div className="h-4 w-96 rounded bg-muted" />
                                <div className="h-32 rounded bg-muted" />
                                <div className="h-32 rounded bg-muted" />
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        );
    }

    // ========================================================
    // UI
    // ========================================================

    return (
        <div className="min-h-screen bg-muted/20 p-20 ml-44">
            <div className="mx-auto max-w-5xl px-6 py-8">
                <Button
                    variant="ghost"
                    className="mb-6 -ml-2 gap-2 text-muted-foreground hover:text-foreground"
                    onClick={() => navigate(-1)}
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                </Button>

                <div className="mb-8">
                    <p className="mb-2 text-sm text-muted-foreground">
                        Enrollment / Form
                    </p>

                    <h1 className="text-2xl font-semibold tracking-tight">
                        {template?.name || "Enrollment Form"}
                    </h1>

                    <p className="mt-2 text-sm text-muted-foreground">
                        Complete the questions for this farmer enrollment.
                    </p>
                </div>

                {enrollment && (
                    <Card className="mb-6">
                        <CardHeader>
                            <CardTitle>Enrollment Details</CardTitle>
                            <CardDescription>
                                Review the enrollment information before submitting responses.
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="grid gap-4 sm:grid-cols-3">
                            <div>
                                <p className="text-xs uppercase tracking-wide text-muted-foreground">
                                    Enrollment ID
                                </p>
                                <p className="mt-1 font-medium">
                                    #{enrollment.id}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs uppercase tracking-wide text-muted-foreground">
                                    Farmer
                                </p>
                                <p className="mt-1 font-medium">
                                    {enrollment.farmer_name ||
                                        enrollment.farmer?.name ||
                                        "—"}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs uppercase tracking-wide text-muted-foreground">
                                    Program
                                </p>
                                <p className="mt-1 font-medium">
                                    {enrollment.program_name ||
                                        enrollment.program?.name ||
                                        "—"}
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {validationError && (
                    <Card className="mb-6 border-destructive/30">
                        <CardContent className="p-4">
                            <p className="text-sm text-destructive">
                                {validationError}
                            </p>
                        </CardContent>
                    </Card>
                )}

                {responseError && !validationError && (
                    <Card className="mb-6 border-destructive/30">
                        <CardContent className="p-4">
                            <p className="text-sm text-destructive">
                                {String(responseError)}
                            </p>
                        </CardContent>
                    </Card>
                )}

                {successMessage && (
                    <Card className="mb-6 border-green-500/30">
                        <CardContent className="flex items-center gap-3 p-4">
                            <CheckCircle2 className="h-5 w-5 text-green-600" />
                            <p className="text-sm text-green-700">
                                {successMessage}
                            </p>
                        </CardContent>
                    </Card>
                )}

                <Card className="overflow-hidden">
                    <CardHeader className="border-b">
                        <CardTitle>Questions</CardTitle>
                        <CardDescription>
                            Answer the questions below. Conditional questions will appear automatically based on your selections.
                        </CardDescription>
                    </CardHeader>

                    <CardContent className="p-0">
                        {!rootQuestions.length ? (
                            <div className="p-8 text-center text-sm text-muted-foreground">
                                No questions have been configured for this enrollment form.
                            </div>
                        ) : (
                            rootQuestions.map((question, index) =>
                                renderQuestionTree(
                                    question,
                                    index,
                                    0
                                )
                            )
                        )}
                    </CardContent>
                </Card>

                {rootQuestions.length > 0 && (
                    <div className="mt-6 flex justify-end">
                        <Button
                            type="button"
                            onClick={handleSubmit}
                            disabled={saving}
                            className="gap-2"
                        >
                            <Save className="h-4 w-4" />
                            {saving
                                ? "Saving..."
                                : "Save Responses"}
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default EnrollmentForm;
