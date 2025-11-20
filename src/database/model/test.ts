import { Model } from '@nozbe/watermelondb';
import { field, readonly } from '@nozbe/watermelondb/decorators';

export default class Test extends Model {
  static table = 'test';
  @field('title') title!: string;
  @readonly @field('created_at') createdAt!: Date;
  @readonly @field('updated_at') updatedAt!: Date;
}
