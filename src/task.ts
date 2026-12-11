import { z } from "zod";

const status = z.enum(["pending", "doing", "done"]);
const title = z.string().trim().min(1).max(120);
const description = z.string().max(1000).nullable();

export const createSchema = z.strictObject({
  title,
  description: description.default(null),
  status: status.default("pending"),
});
export const updateSchema = z
  .strictObject({ title, description, status })
  .partial()
  .refine((d) => Object.keys(d).length > 0, "Envie ao menos um campo");
export const listSchema = z.object({ status: status.optional() });
export const idSchema = z.coerce.number().int().positive();

export type NewTask = z.infer<typeof createSchema>;
export type TaskChanges = z.infer<typeof updateSchema>;
export type Task = NewTask & { id: number; created_at: Date };

export interface TaskRepository {
  list(status?: Task["status"]): Promise<Task[]>;
  find(id: number): Promise<Task | undefined>;
  create(data: NewTask): Promise<Task>;
  update(id: number, data: TaskChanges): Promise<Task | undefined>;
  remove(id: number): Promise<boolean>;
}
