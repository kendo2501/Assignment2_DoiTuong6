// backend/server.js

import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { tinhDiemHocLuc } from './tinhHocLuc.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(bodyParser.json());

app.post('/api/tinh-diem-hoc-luc', (req, res) => {
  const { diem10, diem11, diem12, diemTN } = req.body;

  if ([diem10, diem11, diem12, diemTN].some(isNaN)) {
    return res.status(400).json({ error: 'Invalid input' });
  }

  const ketQua = tinhDiemHocLuc(diem10, diem11, diem12, diemTN);
  res.json({ diemHocLuc: ketQua });
});

app.listen(PORT, () => {
  console.log(`✅ Server đang chạy tại http://localhost:${PORT}`);
});
