import { Field, InputType } from '@nestjs/graphql';
import { IsEnum, IsMongoId, IsOptional, Length, ValidateIf } from 'class-validator';
import { BoardArticleStatus } from '../../enums/board-article.enum.js';

@InputType()
export class BoardArticleUpdate {
	@IsMongoId()
	@Field(() => String)
	_id: string;

	@ValidateIf((_, value) => value !== undefined)
	@IsEnum(BoardArticleStatus)
	@Field(() => BoardArticleStatus, { nullable: true })
	articleStatus?: BoardArticleStatus;

	@ValidateIf((_, value) => value !== undefined)
	@Length(3, 50)
	@Field(() => String, { nullable: true })
	articleTitle?: string;

	@ValidateIf((_, value) => value !== undefined)
	@Length(3, 250)
	@Field(() => String, { nullable: true })
	articleContent?: string;

	@IsOptional()
	@Field(() => String, { nullable: true })
	articleImage?: string | null;
}
