const express = require('express');
const cors = require('cors');
const PORT = 3000

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.get("/", (req, res, next) => {
    res.status(200).json({
        code: 200,
        message: "ok"
    })
})

// Route Fallback 404
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Endpoint '${req.method} ${req.originalUrl}' tidak ditemukan.`,
  });
});

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
})