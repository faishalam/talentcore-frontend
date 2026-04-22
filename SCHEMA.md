// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

enum Role {
  admin
  coach
}

enum MatchResult {
  win
  loss
  draw
}

enum MatchStatus {
  upcoming
  live
  past
}

enum MediaType {
  image
  video
}

enum ApplicationType {
  talent
  staff
}

enum SponsorType {
  sponsor
  partner
}

enum PostType {
  news
  program
}

model User {
  id            String @id @default(uuid())
  username      String
  email         String @unique
  password_hash String
  role          Role

  created_at DateTime @default(now())
  updated_at DateTime @updatedAt

  refresh_tokens       RefreshToken[]
  games                Game[]
  game_roles           GameRole[]
  teams                Team[]
  created_talents      Talent[]             @relation("TalentCreatedBy")
  talent_account       Talent?              @relation("TalentUser")
  matches              Match[]
  news                 News[]
  galleries            Gallery[]
  achievements         Achievement[]
  sponsors             Sponsor[]
  faqs                 Faq[]
  offices              Office[]
  site_settings        SiteSettings[]
  headlines            Headline[]
  advantages           Advantage[]
  headline_foundations HeadlineFoundation[]
  quote_founders       QuoteFounder[]

  @@map("users")
}

model RefreshToken {
  id         String   @id @default(uuid())
  token      String   @unique
  user_id    String
  expires_at DateTime
  created_at DateTime @default(now())

  user User @relation(fields: [user_id], references: [id], onDelete: Cascade)

  @@map("refresh_tokens")
}

model Game {
  id                   String   @id @default(uuid())
  name                 String
  description          String?
  photo_url            String?
  relevance_curriculum String?
  created_by           String
  created_at           DateTime @default(now())

  creator      User          @relation(fields: [created_by], references: [id])
  game_roles   GameRole[]
  teams        Team[]
  applications Application[]
  matches      Match[]

  @@map("games")
}

model GameRole {
  id          String  @id @default(uuid())
  game_id     String
  name        String
  description String?
  created_by  String

  game         Game          @relation(fields: [game_id], references: [id])
  creator      User          @relation(fields: [created_by], references: [id])
  team_members TeamMember[]
  applications Application[]

  @@unique([game_id, name])
  @@map("game_roles")
}

model Team {
  id          String   @id @default(uuid())
  name        String
  user_id     String
  game_id     String
  description String?
  logo_url    String?
  created_at  DateTime @default(now())
  updated_at  DateTime @updatedAt

  coach        User         @relation(fields: [user_id], references: [id])
  game         Game         @relation(fields: [game_id], references: [id])
  team_members TeamMember[]
  matches      Match[]

  @@map("teams")
}

model Talent {
  id           String   @id @default(uuid())
  user_id      String?  @unique
  fullname     String?
  ign          String
  rank         String?
  kda          Decimal?
  winrate      Decimal?
  total_match  Int      @default(0)
  photo_url    String?
  bio          String?
  achievements String[]
  created_by   String
  created_at   DateTime @default(now())
  updated_at   DateTime @updatedAt

  user         User?        @relation("TalentUser", fields: [user_id], references: [id])
  creator      User         @relation("TalentCreatedBy", fields: [created_by], references: [id])
  team_members TeamMember[]

  @@map("talents")
}

model TeamMember {
  id           String   @id @default(uuid())
  team_id      String
  talent_id    String
  game_role_id String
  joined_at    DateTime @default(now())

  team      Team     @relation(fields: [team_id], references: [id])
  talent    Talent   @relation(fields: [talent_id], references: [id])
  game_role GameRole @relation(fields: [game_role_id], references: [id])

  @@unique([team_id, talent_id])
  @@map("team_members")
}

model Match {
  id             String      @id @default(uuid())
  title          String?
  team_id        String
  game_id        String
  match_date     DateTime?
  opponent       String?
  status         MatchStatus @default(upcoming)
  score_us       Int?
  score_opponent Int?
  created_by     String
  created_at     DateTime    @default(now())

  team    Team @relation(fields: [team_id], references: [id])
  game    Game @relation(fields: [game_id], references: [id])
  creator User @relation(fields: [created_by], references: [id])

  @@map("matches")
}

model News {
  id            String    @id @default(uuid())
  type          PostType  @default(news)
  title         String?
  content       String?
  description   String?
  thumbnail_url String?
  published_at  DateTime?
  created_by    String
  created_at    DateTime  @default(now())

  creator    User        @relation(fields: [created_by], references: [id])
  news_media NewsMedia[]

  @@map("news")
}

model NewsMedia {
  id          String   @id @default(uuid())
  news_id     String
  content_url String[]

  news News @relation(fields: [news_id], references: [id], onDelete: Cascade)

  @@map("news_media")
}

model Application {
  id         String          @id @default(uuid())
  type       ApplicationType
  game_id    String?
  role_id    String?
  fullname   String?
  email      String?
  phone      String?
  ign        String?
  rank       String?
  cv_url     String?
  experience String?
  created_at DateTime        @default(now())

  game Game?     @relation(fields: [game_id], references: [id])
  role GameRole? @relation(fields: [role_id], references: [id])

  @@map("applications")
}

model Inquiry {
  id         String   @id @default(uuid())
  name       String?
  email      String?
  message    String?
  is_read    Boolean  @default(false)
  created_at DateTime @default(now())

  @@map("inquiries")
}

model Achievement {
  id          String    @id @default(uuid())
  title       String?
  description String?
  date        DateTime?
  created_by  String

  creator User @relation(fields: [created_by], references: [id])

  @@map("achievements")
}

model Sponsor {
  id          String      @id @default(uuid())
  name        String
  logo_url    String?
  website_url String?
  type        SponsorType
  created_by  String
  created_at  DateTime    @default(now())

  creator User @relation(fields: [created_by], references: [id])

  @@map("sponsors")
}

model Faq {
  id         String   @id @default(uuid())
  question   String
  answer     String
  created_by String
  created_at DateTime @default(now())

  creator User @relation(fields: [created_by], references: [id])

  @@map("faqs")
}

model Office {
  id             String   @id @default(uuid())
  name           String
  address        String?
  city           String?
  phone          String?
  email          String?
  description    String?
  lat            Decimal?
  lng            Decimal?
  order          Int      @default(0)
  is_head_office Boolean  @default(false)
  is_future_plan Boolean  @default(false)
  is_active      Boolean  @default(true)
  created_by     String
  created_at     DateTime @default(now())

  creator User @relation(fields: [created_by], references: [id])

  @@map("offices")
}

model SiteSettings {
  id            String   @id @default(uuid())
  site_name     String?
  logo_url      String?
  address       String?
  contact_email String?
  phone         String?
  instagram_url String?
  youtube_url   String?
  tiktok_url    String?
  updated_by    String
  updated_at    DateTime @updatedAt

  updater User @relation(fields: [updated_by], references: [id])

  @@map("site_settings")
}

model Headline {
  id                String   @id @default(uuid())
  photo_url         String
  photo_description String?
  title             String
  title_highlight   String?
  description       String
  created_by        String
  created_at        DateTime @default(now())

  creator User @relation(fields: [created_by], references: [id])

  @@map("headlines")
}

model Advantage {
  id          String   @id @default(uuid())
  label       String? // "WHY CHOOSE US"
  title       String
  description String?
  updated_by  String
  updated_at  DateTime @updatedAt

  updater User            @relation(fields: [updated_by], references: [id])
  items   AdvantageItem[]

  @@map("advantages")
}

model AdvantageItem {
  id           String  @id @default(uuid())
  advantage_id String
  icon         String?
  title        String
  description  String

  advantage Advantage @relation(fields: [advantage_id], references: [id], onDelete: Cascade)

  @@map("advantage_items")
}

model HeadlineFoundation {
  id              String   @id @default(uuid())
  title           String
  title_highlight String?
  description     String?
  vision          String?
  mission         String?
  created_by      String
  created_at      DateTime @default(now())
  updated_at      DateTime @updatedAt

  creator     User        @relation(fields: [created_by], references: [id])
  core_values CoreValue[]

  @@map("headline_foundations")
}

model CoreValue {
  id                     String @id @default(uuid())
  headline_foundation_id String
  title                  String
  description            String

  headline_foundation HeadlineFoundation @relation(fields: [headline_foundation_id], references: [id], onDelete: Cascade)

  @@map("core_values")
}

model QuoteFounder {
  id           String   @id @default(uuid())
  photo_url    String?
  founder_name String?
  quote        String
  created_by   String
  created_at   DateTime @default(now())

  creator User @relation(fields: [created_by], references: [id])

  @@map("quote_founders")
}

model Gallery {
  id            String    @id @default(uuid())
  type          MediaType
  content_url   String
  title         String?
  description   String?
  thumbnail_url String?
  created_by    String
  created_at    DateTime  @default(now())

  creator User @relation(fields: [created_by], references: [id])

  @@map("galleries")
}
