<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

# TalentCore Frontend — Project Guidelines

## Primary Reference

**WAJIB**: Sebelum menulis atau memodifikasi kode apapun, baca dan pahami `CLAUDE.md` di root project secara menyeluruh.
File tersebut adalah satu-satunya sumber kebenaran untuk:

- Struktur folder dan konvensi penamaan
- Pola service (GET List, GET By ID, POST, PATCH, DELETE) — tidak boleh membuat pola lain
- Konvensi `hooks.tsx` (page-level context + provider pattern)
- Konvensi `validator.ts` (Zod schema + inferred type)
- Tech stack dan library yang digunakan
- Daftar larangan (`any` type, logic di `page.tsx`, `'use client'` di `page.tsx`, dll)

## Aturan Tambahan

- Jangan membuat asumsi di luar yang sudah didefinisikan di `CLAUDE.md`
- Untuk referensi endpoint API, lihat `endpoint.md`
- Untuk detail request/response body, lihat `TalentCore.postman_collection.json` di root workspace
- Selalu ikuti 5 pola service yang ada — jangan buat pola baru
- Gunakan context pattern (`hooks.tsx` → Provider → Consumer) untuk setiap halaman
- Semua form wajib menggunakan Zod schema di `validator.ts`

# TalentCore Frontend — Project Guidelines

## Primary Reference

**WAJIB**: Sebelum menulis atau memodifikasi kode apapun, baca dan pahami `CLAUDE.md` di root project secara menyeluruh.
File tersebut adalah satu-satunya sumber kebenaran untuk:

- Struktur folder dan konvensi penamaan
- Pola service (GET List, GET By ID, POST, PATCH, DELETE) — tidak boleh membuat pola lain
- Konvensi `hooks.tsx` (page-level context + provider pattern)
- Konvensi `validator.ts` (Zod schema + inferred type)
- Tech stack dan library yang digunakan
- Daftar larangan (`any` type, logic di `page.tsx`, `'use client'` di `page.tsx`, dll)

## Aturan Tambahan

- Jangan membuat asumsi di luar yang sudah didefinisikan di `CLAUDE.md`
- Untuk referensi endpoint API, lihat `endpoint.md`
- Untuk detail request/response body, lihat `TalentCore.postman_collection.json` di root workspace
- Selalu ikuti 5 pola service yang ada — jangan buat pola baru
- Gunakan context pattern (`hooks.tsx` → Provider → Consumer) untuk setiap halaman
- Semua form wajib menggunakan Zod schema di `validator.ts`
