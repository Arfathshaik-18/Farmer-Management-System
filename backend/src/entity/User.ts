import "reflect-metadata";

import { Entity, Column, PrimaryGeneratedColumn, DeleteDateColumn, CreateDateColumn, UpdateDateColumn, Index, OneToMany, JoinColumn} from "typeorm";
import { Program } from "./Program.js";

export enum UserRole {
  SUPER_ADMIN = "Super Admin",
  ADMIN = "Admin",
}

@Entity()
@Index(
  "IDX_user_email_active_status",
  ['email'],
  {
    unique : true,
    where : '"deletedAt" IS NULL',
  }
)
@Index(
  "IDX_user_role_super_admin_functionalities",
  ['role'],
  {
    unique : true,
    where : "'role' = 'Super Admin'"
  }
)
export class User {
    @PrimaryGeneratedColumn()
    id! : number;

    @Column({type:"varchar"})
    fullName! : string;

    @Column({ type:"varchar"})
    email! : string;

    @Column({ type:"varchar" })
    mobileNumber! : string;

    @Column({ type:"text"})
    password! : string;

    @Column( {type:"enum", enum:UserRole} )
    role! : string;

    @OneToMany(
      () => Program,
      (program) => program.createdBy,
    )
    @JoinColumn({name : 'program_id'})
    programs! : Program[];

    @CreateDateColumn()
    createdAt! : Date;

    @UpdateDateColumn()
    updatedAt! : Date;

    @DeleteDateColumn({
      name : "deletedAt",
      type : "timestamp",
      nullable : true,
    })
    deletedAt? : Date | null;

}