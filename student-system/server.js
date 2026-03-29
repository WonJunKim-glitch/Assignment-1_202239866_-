const express = require('express');
const app = express();
const studentRoutes = require('./routes/studentRoutes');

// JSON 데이터를 처리하기 위한 미들웨어
app.use(express.json());

// 라우터 적용
app.use('/students', studentRoutes);

const PORT = process.env.PORT || 3500;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});