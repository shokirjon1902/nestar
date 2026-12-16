import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { View } from '../../libs/dto/view/view';
import { ViewInput } from '../../libs/dto/view/view.input';
import { T } from '../../libs/types/common';

@Injectable()
export class ViewService {
	constructor(@InjectModel('View') private readonly viewModel: Model<View | null>) {}

	public async recordView(input: ViewInput): Promise<View | null> {
		console.log('RECORD VIEW CALLED:', input);
		const viewExist = await this.checkViewExistance(input);
		if (!viewExist) {
			console.log('-- New view insert');
			return await this.viewModel.create(input);
		} else return null;
	}

	private async checkViewExistance(input: ViewInput): Promise<View | null> {
		const { memberId, viewRefId, viewGroup } = input;
		const search: T = { memberId: memberId, viewRefId: viewRefId, viewGroup: viewGroup };
		return await this.viewModel.findOne(search).exec();
	}
}
