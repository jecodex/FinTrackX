// database/model/Account.ts
import { Model } from '@nozbe/watermelondb';
import { field } from '@nozbe/watermelondb/decorators';

export default class Account extends Model {
  static table = 'accounts';

  @field('name') name!: string;
  @field('balance') balance!: number;
  @field('type') type!: string;
}
