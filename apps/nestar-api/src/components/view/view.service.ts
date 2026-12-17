import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import type { ClientSession } from 'mongoose';
import { View } from '../../libs/dto/view/view';
import { ViewInput } from '../../libs/dto/view/view.input';

@Injectable()
export class ViewService {
	constructor(@InjectModel('View') private readonly viewModel: Model<View>) {}

	public async recordView(input: ViewInput, session?: ClientSession): Promise<View | null> {
		const viewExists = await this.viewModel.findOne(input, null, { session }).exec();
		if (viewExists) return null;

		const [view] = await this.viewModel.create([input], { session });
		return view;
	}
}
