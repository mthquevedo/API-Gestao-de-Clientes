
async function connectionChecker(db) {
    try {
        const res = await db.query("SELECT NOW()");
        console.log("✅ Conexão estabelecida com o banco de dados! Hora local:", res.rows[0].now);
    } catch (error) {
        console.error("❌ Erro ao conectar com o banco:", error.message);
    }
}

export default connectionChecker;