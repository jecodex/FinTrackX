// database/model/Transaction.ts
import { Model } from '@nozbe/watermelondb';
import { field, relation } from '@nozbe/watermelondb/decorators';

export default class Transaction extends Model {
  static table = 'transactions';

  @field('amount') amount!: number;
  @field('title') title?: string;
  @field('note') note?: string;
  @field('date') date!: number;
  @field('type') type!: string;
  @field('category_id') category_id!: string;

  @relation('categories', 'category_id') category: any;

  @field('is_giving') is_giving?: boolean;
  @field('from_person') from_person?: string;
  @field('to_person') to_person?: string;
  @field('return_date') return_date?: number;
}
