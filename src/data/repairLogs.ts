// 以下為展示網站資訊架構的案例格式示例，正式上線前請替換為已獲授權的實際案件資料。
// 以下為展示網站資訊架構的案例格式示例，正式上線前請替換為已獲授權的實際案件資料。
export const repairLogs = [
  {
    id: 'OBS-001',
    category: 'PCB板',
    device: 'EMU500串列及網路控制器SES',
    symptom: '設備上電後無法完成正常啟動程序，操作與通訊功能異常。',
    diagnosis: '依供電、訊號等介面分段檢測，確認異常範圍及接點狀態。',
    solution: '修復異常電路與接點，更換適用元件，並進行功能確認。',
    turnaround: '約90日',
    costRange: '檢測後報價'
  },
  {
    id: 'OBS-002',
    category: 'PCB板',
    device: 'EMU800旅客資訊系統PA播音控制器',
    symptom: '設備可正常啟動，但播音輸出無聲或音源輸出異常。',
    diagnosis: '分段檢測音源輸入、訊號處理與輸出端，確認是否異常。',
    solution: '修復異常電路或更換適用元件，確認輸出功能保持正常。',
    turnaround: '約60日',
    costRange: '檢測後報價'
  },
  {
    id: 'OBS-003',
    category: 'PCB板',
    device: '門機控制盒（DCU）',
    symptom: '設備上電後無法正常啟動，控制或通訊功能異常。',
    diagnosis: '檢測電源輸入、控制訊號介面，確認異常及接點狀態。',
    solution: '針對確認異常的元件、焊點或電路進行修復，執行啟動與功能確認。',
    turnaround: '約90日',
    costRange: '檢測後報價'
  },
  {
    id: 'FAB-001',
    category: '機械零件加工、製作',
    device: '襯套／銷類零件',
    symptom: '既有零件因磨耗、變形或損壞，需依樣品製作替換件。',
    diagnosis: '依來樣量測外徑、內徑、長度、配合位置及公差。',
    solution: '確認材質與尺寸規格進行車削加工，完成後檢驗尺寸。',
    turnaround: '約30日',
    costRange: '圖面／樣品評估後報價'
  },
  {
    id: 'FAB-002',
    category: '機械零件加工、製作',
    device: '鈑金固定支座',
    symptom: '既有支座因安裝空間、孔位，需調整尺寸。',
    diagnosis: '依樣品確認板厚、折彎角度、孔位、安裝介面及相關尺寸。',
    solution: '確認規格進行加工，完成後核對外觀、孔位與安裝尺寸。',
    turnaround: '約90日',
    costRange: '圖面／樣品評估後報價'
  },
  {
    id: 'FAB-003',
    category: '機械零件加工、製作',
    device: '塑膠導槽與線夾',
    symptom: '設備配線固定、導引或保護零件需補製或更換。',
    diagnosis: '依零件、安裝位置等需求，確認外型、固定方式與尺寸。',
    solution: '確認需求選用適當材料與成型方式，完成後檢查組裝適配性。',
    turnaround: '約60日',
    costRange: '需求確認後報價'
  }
];
