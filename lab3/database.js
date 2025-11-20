
import * as SQLite from "expo-sqlite";

let dbPromise = null;

// obtinem conexiunea la baza de date
async function getDb() {
    if (!dbPromise) {
        dbPromise = SQLite.openDatabaseAsync("cookbook.db");
    }
    return dbPromise;
}

// se apeleaza o singura data la start
export async function initDb() {
    try {
        const db = await getDb();
        await db.execAsync(`
      CREATE TABLE IF NOT EXISTS recipes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        ingredients TEXT NOT NULL,
        instructions TEXT NOT NULL,
        image TEXT
      );
    `);
        console.log("Tabela recipes este gata.");
    } catch (e) {
        console.log("Eroare initDb:", e);
    }
}

// INSERT
export async function insertRecipe(title, ingredients, instructions, image) {
    const db = await getDb();
    await db.runAsync(
        "INSERT INTO recipes (title, ingredients, instructions, image) VALUES (?, ?, ?, ?);",
        title,
        ingredients,
        instructions,
        image
    );
}

// SELECT * FROM recipes
export async function getAllRecipes() {
    const db = await getDb();
    const rows = await db.getAllAsync("SELECT * FROM recipes ORDER BY id DESC;");
    return rows; // array de obiecte
}

// SELECT ... WHERE id = ?
export async function getRecipeById(id) {
    const db = await getDb();
    const row = await db.getFirstAsync("SELECT * FROM recipes WHERE id = ?;", [id]);
    return row || null;
}
