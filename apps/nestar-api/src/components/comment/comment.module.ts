import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import CommentSchema from '../../schemas/Comment.model.js';
import { AuthModule } from '../auth/auth.module.js';
import { BoardArticleModule } from '../board-article/board-article.module.js';
import { MemberModule } from '../member/member.module.js';
import { PropertyModule } from '../property/property.module.js';
import { CommentResolver } from './comment.resolver.js';
import { CommentService } from './comment.service.js';

@Module({
	imports: [
		MongooseModule.forFeature([{ name: 'Comment', schema: CommentSchema }]),
		AuthModule,
		BoardArticleModule,
		MemberModule,
		PropertyModule,
	],
	providers: [CommentResolver, CommentService],
	exports: [CommentService],
})
export class CommentModule {}
