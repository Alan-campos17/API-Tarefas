import type { Pool, ResultSetHeader, RowDataPacket } from "mysql2/promise";
import type { Task, TaskRepository } from "./task";

type Row = Task & RowDataPacket;

export function mysqlRepository(db: Pool): TaskRepository {
  const find = async (id: number) => {
    const [rows] = await db.execute<Row[]>("SELECT * FROM tasks WHERE id = ?", [id]);
    return rows[0];
  };

  return {
    find,
    async list(status) {
      const where = status ? "WHERE status = ?" : "";
      const [rows] = await db.execute<Row[]>(`SELECT * FROM tasks ${where} ORDER BY id`, status ? [status] : []);
      return rows;
    },
    async create({ title, description, status }) {
      const [result] = await db.execute<ResultSetHeader>(
        "INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)",
        [title, description, status],
      );
      return (await find(result.insertId))!;
    },
    async update(id, data) {
      // As colunas vêm do schema validado; os valores vão como parâmetros.
      const columns = Object.keys(data).map((key) => `${key} = ?`).join(", ");
      await db.execute(`UPDATE tasks SET ${columns} WHERE id = ?`, [...Object.values(data), id]);
      return find(id);
    },
    async remove(id) {
      const [result] = await db.execute<ResultSetHeader>("DELETE FROM tasks WHERE id = ?", [id]);
      return result.affectedRows > 0;
    },
  };
}
