/**
 * Veri yönetimi paneli — yedekleme ve dışa aktarma varsayılanları.
 */

export const defaultLastBackup = '22.07.2026 03:00';

export const exportFormats = [
  {
    id: 'CSV',
    label: 'CSV Olarak İndir',
    icon: 'fa-solid fa-file-csv',
    iconColor: '#2dce89',
  },
  {
    id: 'PDF',
    label: 'PDF Raporu İndir',
    icon: 'fa-solid fa-file-pdf',
    iconColor: '#f5365c',
  },
];

export const dataManagementToasts = {
  backupSuccess: 'Yeni veritabanı yedeği alındı.',
  export: (format) =>
    `Sistem verileri ${format} olarak dışa aktarılıyor... (demo)`,
};
