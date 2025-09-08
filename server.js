import "dotenv/config.js";
import app from "./src/app.js";

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`✅ Backend escutando em https:localhost:${port}`);
});