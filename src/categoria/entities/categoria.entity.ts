import { IsNotEmpty } from 'class-validator';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'tb_categorias' })
export class Categoria {
  @PrimaryGeneratedColumn()
  id: number;

  @IsNotEmpty()
  @Column({ length: 100, nullable: false })
  marca: string;

  @IsNotEmpty()
  @Column({ default: false, nullable: false })
  tarja_preta: boolean;

  @IsNotEmpty()
  @Column({ default: false, nullable: false })
  generico: boolean;
}
