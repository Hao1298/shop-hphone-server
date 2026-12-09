import app from "./app.js";

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`HPhone API đang chạy tại http://localhost:${PORT}`);
});
