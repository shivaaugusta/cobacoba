# Digital Document Approval Tracker (DDAT)

Sistem frontend untuk tracking persetujuan dokumen internal perusahaan.

## Tech Stack

- **Next.js 14** – App Router
- **TypeScript** – Type safety
- **Tailwind CSS** – Styling
- **Lucide React** – Icons

## Setup & Run

```bash
npm install
npm run dev
```

Buka http://localhost:3000

Login otomatis redirect ke `/login`. Gunakan kredensial demo:
- **Email**: budi.santoso@company.co.id
- **Password**: password123
- **Role**: PMO

## Struktur Pages

| Route | Deskripsi |
|-------|-----------|
| `/login` | Halaman login |
| `/dashboard` | Dashboard ringkasan |
| `/documents` | Daftar semua dokumen |
| `/documents/[id]` | Detail dokumen + timeline |
| `/approval` | Antrian review PMO |
| `/approval/[id]` | Halaman review & aksi |
| `/revision` | Riwayat revisi semua dokumen |
| `/notification` | Pusat notifikasi |
| `/print` | Dokumen siap cetak |

## Folder Structure

```
src/
├── app/
│   ├── dashboard/
│   ├── documents/[id]/
│   ├── approval/[id]/
│   ├── revision/
│   ├── notification/
│   ├── print/
│   └── login/
├── components/
│   ├── layout/     (AppShell, Sidebar, Navbar)
│   ├── document/   (DocumentTable, RevisionHistory)
│   ├── workflow/   (Timeline, ApprovalModal)
│   └── ui/         (Card, StatusBadge, NotificationCard)
├── lib/
│   ├── dummy-data.ts
│   └── utils.ts
└── types/
    └── index.ts
```

## Warna Brand

| Token | Hex | Kegunaan |
|-------|-----|----------|
| Primary | `#19325C` | Sidebar, tombol utama |
| Danger | `#ED3833` | Revisi, error |
| Warning | `#BB9347` | Menunggu review |
| Success | `#0E736E` | Disetujui |

## Catatan

- Semua data adalah **dummy data** (tidak ada backend)
- Role default demo: **PMO** (Budi Santoso)
- Dokumen yang tampil di `/approval` adalah dokumen dengan `currentDepartment === 'PMO'`
