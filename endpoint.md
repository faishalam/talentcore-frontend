# TalentCore — Endpoint Tracker

Format: `[STATUS] METHOD /path — Deskripsi`

Status:

- `[DONE]` → sudah selesai dibuat
- `[TODO]` → belum dibuat

---

## AUTH

[DONE] POST /auth/login — Login, return accessToken + set cookie refreshToken
[DONE] POST /auth/refresh — Rotate refresh token
[DONE] POST /auth/logout — Logout, hapus refresh token
[DONE] GET /auth/me — Get current user

## PUBLIC

[DONE] GET /games — List semua game
[DONE] GET /games/:id — Detail game + game roles
[DONE] GET /teams — List semua tim, filter ?game_id
[DONE] GET /teams/:id — Detail tim + roster
[DONE] GET /talents — List semua talent, filter ?game_id&is_active
[DONE] GET /talents/:id — Detail talent + achievements
[DONE] GET /matches — List pertandingan, filter ?status&team_id
[DONE] GET /news — List berita published, pagination ?page&limit
[DONE] GET /news/:slug — Detail berita + media
[DONE] GET /programs — List program sorted by level
[DONE] GET /achievements — List achievement + talents
[DONE] GET /sponsors — List sponsor aktif sorted by order
[DONE] GET /faqs — List FAQ aktif sorted by order
[DONE] GET /offices — List kantor aktif
[DONE] GET /site-settings — Konfigurasi global website
[DONE] POST /applications — Form pendaftaran talent atau staff
[DONE] POST /inquiries — Form contact us

## CMS — Users [Admin]

[DONE] GET /cms/users — List semua user
[DONE] GET /cms/users/:id — Detail user
[DONE] POST /cms/users — Buat user baru
[DONE] PATCH /cms/users/:id — Update user
[DONE] DELETE /cms/users/:id — Hapus user

## CMS — Games

[DONE] GET /cms/games — List semua game
[DONE] GET /cms/games/:id — Detail game
[DONE] POST /cms/games — Buat game baru
[DONE] PATCH /cms/games/:id — Update game
[DONE] DELETE /cms/games/:id — Hapus game

## CMS — Game Roles

[DONE] GET /cms/game-roles — List semua role, filter ?game_id
[DONE] GET /cms/game-roles/:id — Detail role
[DONE] POST /cms/game-roles — Buat role baru
[DONE] PATCH /cms/game-roles/:id — Update role
[DONE] DELETE /cms/game-roles/:id — Hapus role

## CMS — Teams

[DONE] GET /cms/teams — List semua tim
[DONE] GET /cms/teams/:id — Detail tim
[DONE] POST /cms/teams — Buat tim baru
[DONE] PATCH /cms/teams/:id — Update tim
[DONE] DELETE /cms/teams/:id — Hapus tim

## CMS — Talents

[DONE] GET /cms/talents — List semua talent
[DONE] GET /cms/talents/:id — Detail talent
[DONE] POST /cms/talents — Buat talent baru
[DONE] PATCH /cms/talents/:id — Update talent
[DONE] DELETE /cms/talents/:id — Hapus talent

## CMS — Team Members

[DONE] GET /cms/team-members — List semua member, filter ?team_id
[DONE] GET /cms/team-members/:id — Detail member
[DONE] POST /cms/team-members — Tambah member ke tim
[DONE] DELETE /cms/team-members/:id — Hapus member dari tim

## CMS — Matches

[DONE] GET /cms/matches — List semua pertandingan
[DONE] GET /cms/matches/:id — Detail pertandingan
[DONE] POST /cms/matches — Buat jadwal pertandingan baru
[DONE] PATCH /cms/matches/:id — Update pertandingan (termasuk hasil)
[DONE] DELETE /cms/matches/:id — Hapus pertandingan

## CMS — News [Admin]

[DONE] GET /cms/news — List semua berita (draft + published)
[DONE] GET /cms/news/:id — Detail berita
[DONE] POST /cms/news — Buat berita baru
[DONE] PATCH /cms/news/:id — Update berita (termasuk publish)
[DONE] DELETE /cms/news/:id — Hapus berita

## CMS — Media [Admin]

[DONE] GET /cms/media — List semua media
[DONE] GET /cms/media/:id — Detail media
[DONE] POST /cms/media — Upload media baru
[DONE] DELETE /cms/media/:id — Hapus media

## CMS — Job Posts [Admin]

[DONE] GET /cms/job-posts — List semua lowongan
[DONE] GET /cms/job-posts/:id — Detail lowongan
[DONE] POST /cms/job-posts — Buat lowongan baru
[DONE] PATCH /cms/job-posts/:id — Update lowongan (buka/tutup)
[DONE] DELETE /cms/job-posts/:id — Hapus lowongan

## CMS — Applications [Admin]

[DONE] GET /cms/applications — List pelamar, filter ?type&status&job_post_id
[DONE] GET /cms/applications/:id — Detail pelamar
[DONE] PATCH /cms/applications/:id/status — Update status seleksi + catatan
[DONE] DELETE /cms/applications/:id — Hapus data pelamar

## CMS — Inquiries [Admin]

[DONE] GET /cms/inquiries — List pesan masuk, filter ?is_read
[DONE] GET /cms/inquiries/:id — Detail pesan
[DONE] PATCH /cms/inquiries/:id/read — Tandai sudah dibaca
[DONE] DELETE /cms/inquiries/:id — Hapus pesan

## CMS — Programs [Admin]

[DONE] GET /cms/programs — List semua program
[DONE] GET /cms/programs/:id — Detail program
[DONE] POST /cms/programs — Buat program baru
[DONE] PATCH /cms/programs/:id — Update program
[DONE] DELETE /cms/programs/:id — Hapus program

## CMS — Achievements

[DONE] GET /cms/achievements — List semua achievement
[DONE] GET /cms/achievements/:id — Detail achievement
[DONE] POST /cms/achievements — Buat achievement baru
[DONE] PATCH /cms/achievements/:id — Update achievement
[DONE] DELETE /cms/achievements/:id — Hapus achievement
[DONE] POST /cms/achievements/:id/talents — Assign achievement ke talent
[DONE] DELETE /cms/achievements/:id/talents/:talentId — Unassign achievement dari talent

## CMS — Sponsors [Admin]

[DONE] GET /cms/sponsors — List semua sponsor
[DONE] GET /cms/sponsors/:id — Detail sponsor
[DONE] POST /cms/sponsors — Tambah sponsor baru
[DONE] PATCH /cms/sponsors/:id — Update sponsor
[DONE] DELETE /cms/sponsors/:id — Hapus sponsor

## CMS — FAQs [Admin]

[DONE] GET /cms/faqs — List semua FAQ
[DONE] GET /cms/faqs/:id — Detail FAQ
[DONE] POST /cms/faqs — Buat FAQ baru
[DONE] PATCH /cms/faqs/:id — Update FAQ
[DONE] DELETE /cms/faqs/:id — Hapus FAQ

## CMS — Offices [Admin]

[DONE] GET /cms/offices — List semua kantor
[DONE] GET /cms/offices/:id — Detail kantor
[DONE] POST /cms/offices — Tambah kantor baru
[DONE] PATCH /cms/offices/:id — Update kantor
[DONE] DELETE /cms/offices/:id — Hapus kantor

## CMS — Site Settings [Admin]

[DONE] GET /cms/site-settings — Get konfigurasi global
[DONE] PATCH /cms/site-settings — Update konfigurasi global
