import { PartialType } from '@nestjs/mapped-types';
import { CreatePrecoDto } from './create-preco.dto';

export class UpdatePrecoDto extends PartialType(CreatePrecoDto) {}