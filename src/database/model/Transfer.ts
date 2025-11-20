// database/model/Transfer.ts
import { Model } from '@nozbe/watermelondb';
import { field, relation } from '@nozbe/watermelondb/decorators';

export default class Transfer extends Model {
  static table = 'transfers';

  @field('amount') amount!: number;
  @field('note') note?: string;
  @field('date') date!: number;
  @field('card_number') cardNumber?: string;

  @relation('accounts', 'from_account_id') fromAccount: any;
  @relation('accounts', 'to_account_id') toAccount: any;
}
