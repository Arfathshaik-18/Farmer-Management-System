import "reflect-metadata";

import { Entity, Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, PrimaryGeneratedColumn, JoinColumn, ManyToOne, OneToMany } from "typeorm";
import { FormTemplate } from "./FormTemplate.js";
import { QuestionOption } from "./QuestionOption.js";
import { EnrollmentAnswer } from "./EnrollmentAnswer.js";

export enum FormQuestionType {
    TEXT = 'TEXT',
    NUMBER = 'NUMBER',
    YES_NO = 'YES_NO',
    SINGLE_SELECT = 'SINGLE_SELECT',
    MULTIPLE_SELECT = 'MULTIPLE_SELECT',
    DATE = 'DATE'
}

@Entity()

export class FormQuestion {

    @PrimaryGeneratedColumn()
    id! : number

    @ManyToOne(
        () => FormTemplate,
        (formTemplate) => formTemplate.formQuestions,
        {
            nullable : true,
            onDelete : "CASCADE"
        }
    )
    @JoinColumn({name : "formTemplateId"})
    formTemplate! : FormTemplate

    @Column({type : "text"})
    question! : string;

    @Column({type : "boolean"})
    required! : boolean

    @Column({type : 'enum', enum : FormQuestionType})
    questionType! : FormQuestionType

    @Column({type : "integer"})
    displayOrder! : number
    
    @CreateDateColumn()
    createdAt! : Date

    @UpdateDateColumn()
    updatedAt! : Date

    @DeleteDateColumn({
        name : "deletedAt",
        type : "timestamp",
        nullable : true
    })
    deletedAt! : Date

    @OneToMany(() => QuestionOption, (questionOptions) => questionOptions.formQuestion)
    questionOptions! : QuestionOption[]

    @OneToMany(() => EnrollmentAnswer, (enrollmentAnswer) => enrollmentAnswer.formQuestion)
    enrollmentAnswer! : EnrollmentAnswer
}