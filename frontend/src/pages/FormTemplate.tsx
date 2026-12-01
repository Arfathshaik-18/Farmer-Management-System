import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/Store/store";
import { useNavigate, useParams } from "react-router-dom";

import {
    ArrowLeft,
    Calendar,
    Check,
    ChevronDown,
    FileText,
    Hash,
    List,
    Pencil,
    Plus,
    Save,
    Trash2,
    Type,
    X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import { Switch } from "@/components/ui/switch";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import { Badge } from "@/components/ui/badge";

import { Skeleton } from "@/components/ui/skeleton";

import {
    getFormTemplate,
    getQuestions,
    createFormTemplate,
    updateFormTemplate,
    updateQuestion,
    createQuestions,
    createOption,
    getOptions,
    deleteQuestion,
    deleteOption,
    assignChildQuestion
} from "@/Slices/formTemplateSlice";

import type { FormQuestion } from "@/Slices/formTemplateSlice";


type QuestionType =
    | "TEXT"
    | "NUMBER"
    | "YES_NO"
    | "SINGLE_SELECT"
    | "MULTIPLE_SELECT"
    | "DATE";


// ============================================================
// QUESTION TYPE HELPERS
// ============================================================

const getQuestionTypeLabel = (
    type: QuestionType
) => {

    switch (type) {

        case "TEXT":
            return "Text";

        case "NUMBER":
            return "Number";

        case "YES_NO":
            return "Yes / No";

        case "SINGLE_SELECT":
            return "Single Select";

        case "MULTIPLE_SELECT":
            return "Multiple Select";

        case "DATE":
            return "Date";

        default:
            return type;
    }
};


const getQuestionTypeIcon = (
    type: QuestionType
) => {

    switch (type) {

        case "TEXT":
            return <Type className="h-3.5 w-3.5" />;

        case "NUMBER":
            return <Hash className="h-3.5 w-3.5" />;

        case "YES_NO":
            return <Check className="h-3.5 w-3.5" />;

        case "SINGLE_SELECT":
            return <List className="h-3.5 w-3.5" />;

        case "MULTIPLE_SELECT":
            return <List className="h-3.5 w-3.5" />;

        case "DATE":
            return <Calendar className="h-3.5 w-3.5" />;

        default:
            return <FileText className="h-3.5 w-3.5" />;
    }
};


// ============================================================
// SKELETON
// ============================================================

const FormTemplateSkeleton = () => {

    return (

        <div className="min-h-screen bg-muted/20 p-20 ml-44">

            <div className="mx-auto max-w-6xl px-6 py-8">

                {/* Back */}

                <Skeleton className="mb-6 h-9 w-24" />


                {/* Header */}

                <div className="mb-8 space-y-3">

                    <Skeleton className="h-4 w-32" />

                    <Skeleton className="h-9 w-80" />

                    <Skeleton className="h-4 w-125" />

                </div>


                {/* Template Card */}

                <Card className="mb-8">

                    <CardHeader>

                        <Skeleton className="h-6 w-40" />

                        <Skeleton className="h-4 w-80" />

                    </CardHeader>

                    <CardContent className="space-y-5">

                        <Skeleton className="h-4 w-24" />

                        <Skeleton className="h-10 w-full" />

                        <div className="flex justify-end">

                            <Skeleton className="h-10 w-32" />

                        </div>

                    </CardContent>

                </Card>


                {/* Questions Header */}

                <div className="mb-4 flex justify-between">

                    <div className="space-y-2">

                        <Skeleton className="h-6 w-32" />

                        <Skeleton className="h-4 w-56" />

                    </div>

                    <Skeleton className="h-10 w-36" />

                </div>


                {/* Questions */}

                <div className="space-y-4">

                    {[1, 2, 3].map((item) => (

                        <Card key={item}>

                            <CardContent className="p-5">

                                <div className="flex gap-4">

                                    <Skeleton className="h-9 w-9 rounded-full" />

                                    <div className="flex-1 space-y-3">

                                        <Skeleton className="h-5 w-3/4" />

                                        <div className="flex gap-2">

                                            <Skeleton className="h-6 w-24" />

                                            <Skeleton className="h-6 w-20" />

                                        </div>

                                    </div>

                                    <div className="flex gap-2">

                                        <Skeleton className="h-9 w-9" />

                                        <Skeleton className="h-9 w-9" />

                                    </div>

                                </div>

                            </CardContent>

                        </Card>

                    ))}

                </div>

            </div>

        </div>

    );
};


// ============================================================
// MAIN COMPONENT
// ============================================================

const FormTemplate = () => {

    const { program_id } = useParams();

    const navigate = useNavigate();

    const dispatch = useDispatch<AppDispatch>();


    // ========================================================
    // REDUX
    // ========================================================

    const program = useSelector(
        (state: any) =>
            state.programs.program
    );

    const {
        template,
        questions,
        options,
        loading,
    } = useSelector(
        (state: RootState) =>
            state.formTemplate
    );


    // ========================================================
    // TEMPLATE STATE
    // ========================================================

    const [formName, setFormName] =
        useState("");


    // ========================================================
    // QUESTION STATE
    // ========================================================

    const [showQuestionForm, setShowQuestionForm] =
        useState(false);

    const [editingQuestionId, setEditingQuestionId] =
        useState<number | null>(null);

    const [questionText, setQuestionText] =
        useState("");

    const [questionType, setQuestionType] =
        useState<QuestionType>("TEXT");

    const [required, setRequired] =
        useState(false);

    const [displayOrder, setDisplayOrder] =
        useState(1);


    // ========================================================
    // OPTION STATE
    // ========================================================

    const [newOption, setNewOption] =
        useState("");


    const needsOptions =
        questionType === "SINGLE_SELECT" ||
        questionType === "MULTIPLE_SELECT";


    // ========================================================
    // LOAD TEMPLATE
    // ========================================================

    useEffect(() => {

        if (!program_id) return;

        dispatch(
            getFormTemplate(
                Number(program_id)
            )
        );

    }, [program_id, dispatch]);


    // ========================================================
    // DEFAULT TEMPLATE NAME
    // ========================================================

    useEffect(() => {

        if (
            program?.programName &&
            !template
        ) {

            setFormName(
                `${program.programName} Template`
            );

        }

    }, [program, template]);


    // ========================================================
    // LOAD QUESTIONS
    // ========================================================

    useEffect(() => {

        if (!template?.id) return;

        dispatch(
            getQuestions(
                template.id
            )
        );

    }, [template?.id, dispatch]);


    // ========================================================
    // LOAD OPTIONS
    // ========================================================

    useEffect(() => {

        if (!questions.length) return;

        questions.forEach((question) => {

            if (
                question.questionType ===
                "SINGLE_SELECT" ||
                question.questionType ===
                "MULTIPLE_SELECT"
            ) {

                dispatch(
                    getOptions(
                        question.id
                    )
                );

            }

        });

    }, [questions, dispatch]);


    // ========================================================
    // SET EXISTING TEMPLATE NAME
    // ========================================================

    useEffect(() => {

        if (template) {

            setFormName(
                template.name
            );

        }

    }, [template]);


    // ========================================================
    // RESET QUESTION
    // ========================================================

    const resetQuestionForm = () => {

        setQuestionText("");

        setQuestionType("TEXT");

        setRequired(false);

        setDisplayOrder(
            questions.length + 1
        );

        setEditingQuestionId(null);

        setNewOption("");

        setShowQuestionForm(false);
    };


    // ========================================================
    // CREATE TEMPLATE
    // ========================================================

    const handleCreateTemplate = async () => {

        if (!program_id) return;

        if (!formName.trim()) return;

        await dispatch(
            createFormTemplate({
                program_id:
                    Number(program_id),

                name:
                    formName.trim(),
            })
        );

    };


    // ========================================================
    // UPDATE TEMPLATE
    // ========================================================

    const handleUpdateTemplate = async () => {

        if (!template?.id) return;

        if (!formName.trim()) return;

        await dispatch(
            updateFormTemplate({
                id: template.id,
                name: formName.trim(),
            })
        );

    };


    // ========================================================
    // SAVE QUESTION
    // ========================================================

    const handleSaveQuestion = async () => {

        if (!template?.id) return;

        if (!questionText.trim()) return;


        if (editingQuestionId) {

            await dispatch(
                updateQuestion({
                    id: editingQuestionId,

                    question:
                        questionText.trim(),

                    questionType,

                    required,

                    displayOrder,
                })
            );

        } else {

            await dispatch(
                createQuestions({
                    formTemplateId:
                        template.id,

                    question:
                        questionText.trim(),

                    questionType,

                    required,

                    displayOrder,
                })
            );

        }

        resetQuestionForm();

    };


    // ========================================================
    // EDIT QUESTION
    // ========================================================

    const handleEditQuestion = (
        question: FormQuestion
    ) => {

        setEditingQuestionId(
            question.id
        );

        setQuestionText(
            question.question
        );

        setQuestionType(
            question.questionType
        );

        setRequired(
            question.required
        );

        setDisplayOrder(
            question.displayOrder
        );

        setShowQuestionForm(true);


        if (
            question.questionType ===
            "SINGLE_SELECT" ||
            question.questionType ===
            "MULTIPLE_SELECT"
        ) {

            dispatch(
                getOptions(
                    question.id
                )
            );

        }

    };


    // ========================================================
    // DELETE QUESTION
    // ========================================================

    const handleDeleteQuestion = async (
        id: number
    ) => {

        const confirmed =
            window.confirm(
                "Are you sure you want to delete this question?"
            );

        if (!confirmed) return;

        await dispatch(
            deleteQuestion(id)
        );

    };


    // ========================================================
    // ADD OPTION
    // ========================================================

    const handleAddOption = async () => {

        if (!newOption.trim()) return;

        if (!editingQuestionId) return;


        const currentOptions =
            options[
            editingQuestionId
            ] || [];


        await dispatch(
            createOption({

                questionId:
                    editingQuestionId,

                option:
                    newOption.trim(),

                displayOrder:
                    currentOptions.length + 1,

            })
        );


        setNewOption("");

    };


    // ========================================================
    // DELETE OPTION
    // ========================================================



    const handleDeleteOption = async (optionId: number) => {
        if (!editingQuestionId) return;

        try {

            const confirmed =
                window.confirm(
                    "Are you sure you want to delete this option?"
                );

            if (!confirmed) return;
            await dispatch(deleteOption(optionId)).unwrap();

            // Fetch latest options after delete
            await dispatch(getOptions(editingQuestionId)).unwrap();
        } catch (error) {
            console.error("Failed to delete option:", error);
        }
    };

    const handleAssignChildQuestion = async (
        optionId: number,
        childQuestionId: number | null
    ) => {
        try {
            await dispatch(
                assignChildQuestion({
                    optionId,
                    childQuestionId,
                })
            ).unwrap();

            // Refresh options so UI gets latest childQuestion
            if (editingQuestionId) {
                await dispatch(
                    getOptions(editingQuestionId)
                ).unwrap();
            }

        } catch (error) {
            console.error(
                "Failed to assign child question:",
                error
            );
        }
    };


    // ========================================================
    // LOADING
    // ========================================================

    if (loading) {

        return (
            <FormTemplateSkeleton />
        );

    }


    // ========================================================
    // UI
    // ========================================================

    return (

        <div className="min-h-screen bg-muted/20 p-20 ml-44">

            <div className="mx-auto max-w-6xl px-6 py-8">


                {/* ================================================= */}
                {/* BACK BUTTON */}
                {/* ================================================= */}

                <Button
                    variant="ghost"
                    className="mb-6 -ml-2 gap-2 text-muted-foreground hover:text-foreground"
                    onClick={() =>
                        navigate(-1)
                    }
                >

                    <ArrowLeft className="h-4 w-4" />

                    Back

                </Button>


                {/* ================================================= */}
                {/* PAGE HEADER */}
                {/* ================================================= */}

                <div className="mb-8">

                    <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">

                        <span>
                            Programs
                        </span>

                        <span>
                            /
                        </span>

                        <span>
                            Form Builder
                        </span>

                    </div>


                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

                        <div>

                            <div className="flex items-center gap-3">

                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">

                                    <FileText className="h-5 w-5 text-primary" />

                                </div>

                                <div>

                                    <h1 className="text-2xl font-bold tracking-tight">

                                        Form Builder

                                    </h1>

                                    <p className="mt-1 text-sm text-muted-foreground">

                                        {program?.programName ||
                                            "Program Enrollment Form"}

                                    </p>

                                </div>

                            </div>

                        </div>


                        {template && (

                            <Badge
                                variant="secondary"
                                className="w-fit gap-1.5 px-3 py-1.5"
                            >

                                <span className="h-2 w-2 rounded-full bg-green-500" />

                                Form Active

                            </Badge>

                        )}

                    </div>

                </div>


                {/* ================================================= */}
                {/* TEMPLATE SETTINGS */}
                {/* ================================================= */}

                <Card className="mb-8 overflow-hidden">

                    <CardHeader className="border-b bg-background">

                        <div className="flex items-center justify-between">

                            <div>

                                <CardTitle>
                                    Form Settings
                                </CardTitle>

                                <CardDescription>
                                    Configure the basic information of your enrollment form.
                                </CardDescription>

                            </div>

                            {template && (

                                <div className="hidden rounded-lg border bg-muted/40 px-3 py-2 text-right sm:block">

                                    <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
                                        Template ID
                                    </p>

                                    <p className="font-semibold">
                                        #{template.id}
                                    </p>

                                </div>

                            )}

                        </div>

                    </CardHeader>


                    <CardContent className="space-y-6 p-6">


                        <div className="max-w-2xl space-y-2">

                            <Label className="text-sm font-medium">

                                Form Name

                            </Label>

                            <Input
                                value={formName}
                                onChange={(e) =>
                                    setFormName(
                                        e.target.value
                                    )
                                }
                                placeholder="Enter form name"
                                className="h-11"
                            />

                            <p className="text-xs text-muted-foreground">

                                This name will be displayed to technicians when they fill out the enrollment form.

                            </p>

                        </div>


                        <div className="flex justify-end border-t pt-5">

                            {!template ? (

                                <Button
                                    type="button"
                                    onClick={
                                        handleCreateTemplate
                                    }
                                    disabled={
                                        !formName.trim()
                                    }
                                    className="gap-2"
                                >

                                    <Save className="h-4 w-4" />

                                    Create Form

                                </Button>

                            ) : (

                                <Button
                                    type="button"
                                    onClick={
                                        handleUpdateTemplate
                                    }
                                    disabled={
                                        !formName.trim()
                                    }
                                    className="gap-2"
                                >

                                    <Save className="h-4 w-4" />

                                    Update Form

                                </Button>

                            )}

                        </div>

                    </CardContent>

                </Card>


                {/* ================================================= */}
                {/* QUESTIONS SECTION HEADER */}
                {/* ================================================= */}

                {template && (

                    <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                        <div>

                            <div className="flex items-center gap-3">

                                <h2 className="text-lg font-semibold">
                                    Questions
                                </h2>

                                <Badge variant="outline">

                                    {questions.length}

                                </Badge>

                            </div>

                            <p className="mt-1 text-sm text-muted-foreground">

                                Define the questions technicians must answer during enrollment.

                            </p>

                        </div>


                        {!showQuestionForm && (

                            <Button
                                onClick={() => {

                                    setDisplayOrder(
                                        questions.length + 1
                                    );

                                    setShowQuestionForm(
                                        true
                                    );

                                }}
                                className="gap-2"
                            >

                                <Plus className="h-4 w-4" />

                                Add Question

                            </Button>

                        )}

                    </div>

                )}


                {/* ================================================= */}
                {/* QUESTION EDITOR */}
                {/* ================================================= */}

                {template &&
                    showQuestionForm && (

                        <Card className="mb-6 border-primary/20 shadow-sm">

                            <CardHeader className="border-b bg-primary/3]">

                                <div className="flex items-start justify-between">

                                    <div>

                                        <div className="flex items-center gap-2">

                                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">

                                                <Pencil className="h-4 w-4 text-primary" />

                                            </div>

                                            <CardTitle className="text-base">

                                                {editingQuestionId
                                                    ? "Edit Question"
                                                    : "Add New Question"}

                                            </CardTitle>

                                        </div>

                                        <CardDescription className="mt-2">

                                            Configure how this question should appear in the enrollment form.

                                        </CardDescription>

                                    </div>


                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={
                                            resetQuestionForm
                                        }
                                    >

                                        <X className="h-4 w-4" />

                                    </Button>

                                </div>

                            </CardHeader>


                            <CardContent className="space-y-6 p-6">


                                {/* Question */}

                                <div className="space-y-2">

                                    <Label>
                                        Question
                                    </Label>

                                    <Input
                                        value={
                                            questionText
                                        }
                                        onChange={(e) =>
                                            setQuestionText(
                                                e.target.value
                                            )
                                        }
                                        placeholder="e.g. What is the total land area?"
                                        className="h-11"
                                    />

                                </div>


                                {/* Type + Order */}

                                <div className="grid gap-5 md:grid-cols-2">


                                    <div className="space-y-2">

                                        <Label>
                                            Question Type
                                        </Label>

                                        <Select
                                            value={
                                                questionType
                                            }
                                            onValueChange={(
                                                value
                                            ) =>
                                                setQuestionType(
                                                    value as QuestionType
                                                )
                                            }
                                        >

                                            <SelectTrigger className="h-11">

                                                <SelectValue />

                                            </SelectTrigger>

                                            <SelectContent>

                                                <SelectItem value="TEXT">
                                                    Text
                                                </SelectItem>

                                                <SelectItem value="NUMBER">
                                                    Number
                                                </SelectItem>

                                                <SelectItem value="YES_NO">
                                                    Yes / No
                                                </SelectItem>

                                                <SelectItem value="SINGLE_SELECT">
                                                    Single Select
                                                </SelectItem>

                                                <SelectItem value="MULTIPLE_SELECT">
                                                    Multiple Select
                                                </SelectItem>

                                                <SelectItem value="DATE">
                                                    Date
                                                </SelectItem>

                                            </SelectContent>

                                        </Select>

                                    </div>


                                    <div className="space-y-2">

                                        <Label>
                                            Display Order
                                        </Label>

                                        <Input
                                            type="number"
                                            min={1}
                                            value={
                                                displayOrder
                                            }
                                            onChange={(e) =>
                                                setDisplayOrder(
                                                    Number(
                                                        e.target.value
                                                    )
                                                )
                                            }
                                            className="h-11"
                                        />

                                    </div>

                                </div>


                                {/* Required */}

                                <div className="flex items-center justify-between rounded-xl border bg-muted/20 p-4">

                                    <div>

                                        <p className="font-medium">
                                            Required Question
                                        </p>

                                        <p className="mt-1 text-xs text-muted-foreground">
                                            Technician must provide an answer.
                                        </p>

                                    </div>

                                    <Switch
                                        checked={
                                            required
                                        }
                                        onCheckedChange={
                                            setRequired
                                        }
                                    />

                                </div>


                                {/* OPTIONS */}

                                {needsOptions && (

                                    <div className="rounded-xl border bg-muted/10 p-5">

                                        <div className="mb-4">

                                            <h3 className="font-medium">
                                                Answer Options
                                            </h3>

                                            <p className="mt-1 text-xs text-muted-foreground">
                                                Add the choices that technicians can select.
                                            </p>

                                        </div>


                                        {!editingQuestionId ? (

                                            <div className="rounded-lg border border-dashed p-4 text-center">

                                                <p className="text-sm font-medium">
                                                    Save the question first
                                                </p>

                                                <p className="mt-1 text-xs text-muted-foreground">
                                                    After saving, edit the question to add answer options.
                                                </p>

                                            </div>

                                        ) : (

                                            <div className="space-y-4">


                                                {/* Add option */}

                                                <div className="flex gap-2">

                                                    <Input
                                                        value={
                                                            newOption
                                                        }
                                                        onChange={(e) =>
                                                            setNewOption(
                                                                e.target.value
                                                            )
                                                        }
                                                        placeholder="Enter an option"
                                                        className="h-10"
                                                        onKeyDown={(
                                                            e
                                                        ) => {

                                                            if (
                                                                e.key ===
                                                                "Enter"
                                                            ) {

                                                                e.preventDefault();

                                                                handleAddOption();

                                                            }

                                                        }}
                                                    />

                                                    <Button
                                                        type="button"
                                                        variant="outline"
                                                        onClick={
                                                            handleAddOption
                                                        }
                                                        disabled={
                                                            !newOption.trim()
                                                        }
                                                    >

                                                        <Plus className="h-4 w-4" />

                                                    </Button>

                                                </div>


                                                {/* Options */}

                                                {options[
                                                    editingQuestionId
                                                ]?.length > 0 ? (

                                                    <div className="space-y-2">

                                                        {options[
                                                            editingQuestionId
                                                        ]
                                                            ?.slice()
                                                            .sort(
                                                                (a, b) =>
                                                                    a.displayOrder -
                                                                    b.displayOrder
                                                            )
                                                            .map((option) => (

                                                                <div
                                                                    key={option.id}
                                                                    className="rounded-lg border bg-background p-3"
                                                                >

                                                                    {/* Option row */}
                                                                    <div className="flex items-center justify-between gap-3">

                                                                        <div className="flex items-center gap-3">

                                                                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-muted text-xs font-medium">
                                                                                {option.displayOrder}
                                                                            </span>

                                                                            <span className="text-sm">
                                                                                {option.option}
                                                                            </span>

                                                                        </div>

                                                                        <Button
                                                                            type="button"
                                                                            variant="ghost"
                                                                            size="icon"
                                                                            onClick={() =>
                                                                                handleDeleteOption(
                                                                                    option.id
                                                                                )
                                                                            }
                                                                        >
                                                                            <Trash2 className="h-4 w-4 text-destructive" />
                                                                        </Button>

                                                                    </div>


                                                                    {/* Conditional Question */}
                                                                    <div className="mt-3 border-t pt-3">

                                                                        <Label className="text-xs text-muted-foreground">
                                                                            Show Question
                                                                        </Label>

                                                                        <Select
                                                                            value={
                                                                                option.childQuestion?.id
                                                                                    ? String(
                                                                                        option.childQuestion.id
                                                                                    )
                                                                                    : "none"
                                                                            }
                                                                            onValueChange={(value) => {

                                                                                const childQuestionId =
                                                                                    value === "none"
                                                                                        ? null
                                                                                        : Number(value);

                                                                                handleAssignChildQuestion(
                                                                                    option.id,
                                                                                    childQuestionId
                                                                                );

                                                                            }}
                                                                        >

                                                                            <SelectTrigger className="mt-2 h-9">
                                                                                <SelectValue placeholder="Select child question" />
                                                                            </SelectTrigger>

                                                                            <SelectContent>

                                                                                <SelectItem value="none">
                                                                                    No child question
                                                                                </SelectItem>

                                                                                {questions
                                                                                    .filter(
                                                                                        (question) =>
                                                                                            question.id !==
                                                                                            editingQuestionId
                                                                                    )
                                                                                    .sort(
                                                                                        (a, b) =>
                                                                                            a.displayOrder -
                                                                                            b.displayOrder
                                                                                    )
                                                                                    .map((question) => (

                                                                                        <SelectItem
                                                                                            key={question.id}
                                                                                            value={String(question.id)}
                                                                                        >
                                                                                            Q{question.displayOrder} —{" "}
                                                                                            {question.question}
                                                                                        </SelectItem>

                                                                                    ))}

                                                                            </SelectContent>

                                                                        </Select>

                                                                    </div>

                                                                </div>

                                                            ))}

                                                    </div>

                                                ) : (

                                                    <p className="text-center text-xs text-muted-foreground">
                                                        No options added yet.
                                                    </p>

                                                )}

                                            </div>

                                        )}

                                    </div>

                                )}


                                {/* ACTIONS */}

                                <div className="flex justify-end gap-2 border-t pt-5">

                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={
                                            resetQuestionForm
                                        }
                                    >

                                        Cancel

                                    </Button>


                                    <Button
                                        type="button"
                                        onClick={
                                            handleSaveQuestion
                                        }
                                        disabled={
                                            !questionText.trim()
                                        }
                                        className="gap-2"
                                    >

                                        <Save className="h-4 w-4" />

                                        {editingQuestionId
                                            ? "Update Question"
                                            : "Save Question"}

                                    </Button>

                                </div>

                            </CardContent>

                        </Card>

                    )}


                {/* ================================================= */}
                {/* QUESTIONS LIST */}
                {/* ================================================= */}

                {template && (

                    <div className="space-y-4">

                        {questions.length === 0 ? (

                            <Card>

                                <CardContent className="flex flex-col items-center justify-center py-16 text-center">

                                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-muted">

                                        <FileText className="h-6 w-6 text-muted-foreground" />

                                    </div>

                                    <h3 className="font-semibold">
                                        No questions yet
                                    </h3>

                                    <p className="mt-1 max-w-sm text-sm text-muted-foreground">

                                        Start building your enrollment form by adding your first question.

                                    </p>

                                    <Button
                                        className="mt-5 gap-2"
                                        onClick={() => {

                                            setDisplayOrder(
                                                1
                                            );

                                            setShowQuestionForm(
                                                true
                                            );

                                        }}
                                    >

                                        <Plus className="h-4 w-4" />

                                        Add First Question

                                    </Button>

                                </CardContent>

                            </Card>

                        ) : (

                            questions
                                .slice()
                                .sort(
                                    (a, b) =>
                                        a.displayOrder -
                                        b.displayOrder
                                )
                                .map(
                                    (
                                        question,
                                        index
                                    ) => (

                                        <Card
                                            key={
                                                question.id
                                            }
                                            className="group transition-shadow hover:shadow-sm"
                                        >

                                            <CardContent className="p-5">

                                                <div className="flex gap-4">


                                                    {/* Question Number */}

                                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">

                                                        {index + 1}

                                                    </div>


                                                    {/* Question Content */}

                                                    <div className="min-w-0 flex-1">


                                                        {/* Question */}

                                                        <div className="flex items-start justify-between gap-4">

                                                            <div>

                                                                <p className="font-medium leading-6">

                                                                    {
                                                                        question.question
                                                                    }

                                                                </p>


                                                                <div className="mt-2 flex flex-wrap items-center gap-2">

                                                                    {/* Type */}

                                                                    <Badge
                                                                        variant="outline"
                                                                        className="gap-1.5 font-normal"
                                                                    >

                                                                        {getQuestionTypeIcon(
                                                                            question.questionType
                                                                        )}

                                                                        {
                                                                            getQuestionTypeLabel(
                                                                                question.questionType
                                                                            )
                                                                        }

                                                                    </Badge>


                                                                    {/* Required */}

                                                                    {question.required ? (

                                                                        <Badge className="bg-primary/10 text-primary hover:bg-primary/10">

                                                                            Required

                                                                        </Badge>

                                                                    ) : (

                                                                        <Badge
                                                                            variant="secondary"
                                                                        >

                                                                            Optional

                                                                        </Badge>

                                                                    )}

                                                                </div>

                                                            </div>


                                                            {/* Actions */}

                                                            <div className="flex shrink-0 gap-1 opacity-100 transition-opacity sm:opacity-70 sm:group-hover:opacity-100">

                                                                <Button
                                                                    type="button"
                                                                    variant="ghost"
                                                                    size="icon"
                                                                    onClick={() =>
                                                                        handleEditQuestion(
                                                                            question
                                                                        )
                                                                    }
                                                                >

                                                                    <Pencil className="h-4 w-4" />

                                                                </Button>


                                                                <Button
                                                                    type="button"
                                                                    variant="ghost"
                                                                    size="icon"
                                                                    onClick={() =>
                                                                        handleDeleteQuestion(
                                                                            question.id
                                                                        )
                                                                    }
                                                                >

                                                                    <Trash2 className="h-4 w-4 text-destructive" />

                                                                </Button>

                                                            </div>

                                                        </div>


                                                        {/* OPTIONS */}

                                                        {(
                                                            question.questionType ===
                                                            "SINGLE_SELECT" ||
                                                            question.questionType ===
                                                            "MULTIPLE_SELECT"
                                                        ) &&

                                                            options[
                                                                question.id
                                                            ]?.length > 0 && (

                                                                <div className="mt-4 rounded-lg bg-muted/40 p-3">

                                                                    <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                                                                        Answer Options
                                                                    </p>


                                                                    <div className="flex flex-wrap gap-2">

                                                                        {options[
                                                                            question.id
                                                                        ]
                                                                            .slice()
                                                                            .sort(
                                                                                (a, b) =>
                                                                                    a.displayOrder -
                                                                                    b.displayOrder
                                                                            )
                                                                            .map(
                                                                                (
                                                                                    option
                                                                                ) => (

                                                                                    <span
                                                                                        key={
                                                                                            option.id
                                                                                        }
                                                                                        className="rounded-md border bg-background px-2.5 py-1 text-xs"
                                                                                    >

                                                                                        {
                                                                                            option.option
                                                                                        }

                                                                                    </span>

                                                                                )
                                                                            )}

                                                                    </div>

                                                                </div>

                                                            )}

                                                    </div>

                                                </div>

                                            </CardContent>

                                        </Card>

                                    )
                                )

                        )}

                    </div>

                )}

            </div>

        </div>
    );
};


export default FormTemplate;
