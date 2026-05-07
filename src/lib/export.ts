/**
 * Export utilities for Pokemon data to CSV and Excel formats
 */

export interface PokemonExportData {
  name: string;
  price: number;
  description: string;
}

/**
 * Convert Pokemon data to CSV format
 */
export function toCsv(data: PokemonExportData[]): string {
  if (data.length === 0) {
    return "Name,Price,Description\n";
  }

  const headers = ["Name", "Price", "Description"];
  const rows = data.map((pokemon) => [
    `"${pokemon.name.replace(/"/g, '""')}"`, // Escape quotes in name
    pokemon.price.toString(),
    `"${pokemon.description.replace(/"/g, '""')}"`, // Escape quotes in description
  ]);

  const csvContent = [headers.join(","), ...rows.map((row) => row.join(","))].join("\n");
  return csvContent;
}

/**
 * Download CSV file to the user's computer
 */
export function downloadCsv(data: PokemonExportData[], filename: string = "pokemon-export.csv"): void {
  const csv = toCsv(data);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  downloadFile(blob, filename);
}

/**
 * Create an Excel XLSX file and download it
 * Uses base64 encoded format for simplicity without external dependencies
 */
export function downloadExcel(data: PokemonExportData[], filename: string = "pokemon-export.xlsx"): void {
  // Create a simple XML-based Excel file
  const csvContent = toCsv(data);
  
  // Convert CSV to Excel XML format
  const excelContent = generateExcelXml(data);
  
  // Create blob with Excel XML mime type
  const blob = new Blob([excelContent], { 
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" 
  });
  
  downloadFile(blob, filename);
}

/**
 * Generate Excel XML content from Pokemon data
 */
function generateExcelXml(data: PokemonExportData[]): string {
  let xmlContent = `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:html="http://www.w3.org/TR/REC-html40">
 <DocumentProperties xmlns="urn:schemas-microsoft-com:office:office">
  <Created>2024-01-01T00:00:00Z</Created>
 </DocumentProperties>
 <Worksheet ss:Name="Pokemon">
  <Table>
   <Row>
    <Cell><Data ss:Type="String">Name</Data></Cell>
    <Cell><Data ss:Type="String">Price</Data></Cell>
    <Cell><Data ss:Type="String">Description</Data></Cell>
   </Row>`;

  for (const pokemon of data) {
    xmlContent += `
   <Row>
    <Cell><Data ss:Type="String">${escapeXml(pokemon.name)}</Data></Cell>
    <Cell><Data ss:Type="Number">${pokemon.price}</Data></Cell>
    <Cell><Data ss:Type="String">${escapeXml(pokemon.description)}</Data></Cell>
   </Row>`;
  }

  xmlContent += `
  </Table>
 </Worksheet>
</Workbook>`;

  return xmlContent;
}

/**
 * Escape special XML characters
 */
function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/**
 * Generic file download helper
 */
function downloadFile(blob: Blob, filename: string): void {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
}

/**
 * Format price for export
 */
export function formatPrice(baseExperience: number, id: number): number {
  return baseExperience + id;
}

/**
 * Format Pokemon description from its types
 */
export function formatDescription(types: Array<{ type: { name: string } }>): string {
  if (!types || types.length === 0) {
    return "Normal-type Pokemon";
  }
  const typeNames = types.map((t) => t.type.name.charAt(0).toUpperCase() + t.type.name.slice(1)).join(", ");
  return `${typeNames}-type Pokemon`;
}
