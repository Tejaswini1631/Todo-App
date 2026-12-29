import { IsString, IsNotEmpty, IsBoolean, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
export class CreateTodoDto {

    @ApiProperty({
  description: 'Title of the Todo',
  example: 'Learn React',
})
    @IsString()
    @IsNotEmpty()
    title: string;

    @ApiPropertyOptional({
  description: 'Description of the Todo',
  example: 'Practice React hooks',
})
    @IsString()
    @IsOptional()
    description?: string;

    @ApiPropertyOptional({
  description: 'Whether the Todo is completed',
  example: false,
})
    @IsBoolean()
    @IsOptional()
    completed?: boolean;
}
