import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum CompanyStatus {
  ACTIVE = 'active',
  SUSPENDED = 'suspended',
  ARCHIVED = 'archived',
}

@Entity('companies')
export class Company {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 255 })
  name!: string;

  @Column({
    type: 'varchar',
    length: 100,
    unique: true,
  })
  slug!: string;

  @Column({
    name: 'registration_number',
    type: 'varchar',
    length: 50,
    nullable: true,
  })
  registrationNumber!: string | null;

  @Column({
    name: 'fiscal_number',
    type: 'varchar',
    length: 50,
    nullable: true,
  })
  fiscalNumber!: string | null;

  @Column({
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  email!: string | null;

  @Column({
    type: 'varchar',
    length: 30,
    nullable: true,
  })
  phone!: string | null;

  @Column({
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  address!: string | null;

  @Column({
    type: 'varchar',
    length: 100,
    nullable: true,
  })
  city!: string | null;

  @Column({
    name: 'country_code',
    type: 'varchar',
    length: 2,
  })
  countryCode!: string;

  @Column({
    type: 'enum',
    enum: CompanyStatus,
    enumName: 'company_status',
    default: CompanyStatus.ACTIVE,
  })
  status!: CompanyStatus;

  @CreateDateColumn({
    name: 'created_at',
    type: 'timestamptz',
  })
  createdAt!: Date;

  @UpdateDateColumn({
    name: 'updated_at',
    type: 'timestamptz',
  })
  updatedAt!: Date;
}