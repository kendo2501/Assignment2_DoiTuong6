export function tinhDiemHocLuc(diem10, diem11, diem12, diemTN) {
  const d10 = diem10 / 3;
  const d11 = diem11 / 3;
  const d12 = diem12 / 3;
  const diemTB = (d10 + d11 + d12) / 3;
  const diemHocTHPTQuyDoi = diemTB * 10;

  const diemTNTHPTQuyDoi = (diemTN / 3) * 10;

  const diemHocLuc = diemHocTHPTQuyDoi * 0.2 + diemTNTHPTQuyDoi * 0.8;

  return diemHocLuc.toFixed(2);
}