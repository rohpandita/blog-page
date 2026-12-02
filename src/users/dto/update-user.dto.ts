import {
    IsString,
    IsOptional,
    MaxLength,
    IsUrl,
} from 'class-validator';

export class UpdateUserDto {
    @IsOptional()
    @IsString()
    @MaxLength(30)
    username?: string;

    @IsOptional()
    @IsString()
    bio?: string;

    @IsOptional()
    @IsUrl()
    image?: string;
}