import app from "./app.js";

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`ShopMini API đang chạy tại http://localhost:${port}`));
