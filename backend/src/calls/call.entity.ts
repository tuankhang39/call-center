import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Call {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  customerName!: string;

  @Column()
  phoneNumber!: string;

  @Column({
    default: 'incoming',
  })
  status!: string;
}
