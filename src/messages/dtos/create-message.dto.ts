import { IsString } from 'class-validator'; // validate input

export class createMessageDto {
  @IsString()
  content: string;
}
