import * as XLSX from "xlsx";

export function readExcel(filePath) {
  const workbook = XLSX.readFile(filePath);
  // 2. Get the name of the first sheet (e.g., "Sheet1")
  const sheetName = workbook.SheetNames[0];
  // 3. Get the sheet object using the sheet name
  const sheet = workbook.Sheets[sheetName];
  return XLSX.utils.sheet_to_json(sheet);
}
