@AGENTS.md

# TalentCore Frontend — CLAUDE.md

Panduan ini adalah sumber kebenaran utama untuk AI coding agent.
Baca seluruh file ini sebelum menulis satu baris kode pun.
Jangan membuat asumsi di luar yang sudah didefinisikan di sini.

---

## 1. Project Overview

TalentCore Frontend adalah website resmi + CMS dashboard untuk yayasan e-sport TalentCore.
Mengkonsumsi REST API dari backend NestJS yang berjalan terpisah.

Terdiri dari dua sisi:

- **(public)** — website publik untuk calon talent, sponsor, dan pengunjung umum
- **(private)** — dashboard admin/coach untuk mengelola seluruh konten

---

## 2. Tech Stack

| Layer         | Teknologi                                                          |
| ------------- | ------------------------------------------------------------------ |
| Framework     | Next.js 15 (App Router)                                            |
| Language      | TypeScript strict mode                                             |
| UI Library    | MUI (Material UI v6)                                               |
| Data Fetching | TanStack Query v5                                                  |
| HTTP Client   | Axios via `HeroServices`                                           |
| Form          | React Hook Form + Zod                                              |
| Auth          | Cookie-based (accessToken in-memory, refreshToken HttpOnly Cookie) |

---

## 3. Struktur Folder

```
src/
├── app/
│   ├── (private)/                              # CMS Dashboard (protected)
│   │   ├── hooks.tsx                           # global private context
│   │   ├── layout.tsx
│   │   ├── validator.ts
│   │   │
│   │   ├── dashboard/
│   │   │   ├── components/
│   │   │   ├── hooks.tsx
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   │
│   │   ├── talents/
│   │   │   ├── [id]/
│   │   │   │   ├── components/
│   │   │   │   │   ├── informationForm/
│   │   │   │   │   │   ├── informationFormData.tsx
│   │   │   │   │   │   └── informationFormSkeleton.tsx
│   │   │   │   │   ├── statsForm/
│   │   │   │   │   │   ├── statsFormData.tsx
│   │   │   │   │   │   └── statsFormSkeleton.tsx
│   │   │   │   │   ├── informationForm.tsx
│   │   │   │   │   ├── statsForm.tsx
│   │   │   │   │   └── stepperNav.tsx
│   │   │   │   ├── hooks/
│   │   │   │   │   └── useTalentSteps.tsx
│   │   │   │   ├── constants.ts
│   │   │   │   ├── hooks.tsx
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   └── validator.ts
│   │   │   ├── components/
│   │   │   │   ├── talentListSkeleton.tsx
│   │   │   │   ├── cardHeader.tsx
│   │   │   │   └── statsCard.tsx
│   │   │   ├── hooks.tsx
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   └── validator.ts
│   │   │
│   │   ├── teams/
│   │   │   ├── [id]/
│   │   │   │   ├── components/
│   │   │   │   │   ├── teamForm/
│   │   │   │   │   │   ├── teamFormData.tsx
│   │   │   │   │   │   └── teamFormSkeleton.tsx
│   │   │   │   │   ├── memberForm/
│   │   │   │   │   │   ├── memberFormData.tsx
│   │   │   │   │   │   └── memberFormSkeleton.tsx
│   │   │   │   │   ├── teamForm.tsx
│   │   │   │   │   ├── memberForm.tsx
│   │   │   │   │   └── stepperNav.tsx
│   │   │   │   ├── hooks/
│   │   │   │   │   └── useTeamSteps.tsx
│   │   │   │   ├── constants.ts
│   │   │   │   ├── hooks.tsx
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   └── validator.ts
│   │   │   ├── components/
│   │   │   ├── hooks.tsx
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   └── validator.ts
│   │   │
│   │   ├── games/
│   │   │   ├── [id]/
│   │   │   │   ├── components/
│   │   │   │   ├── hooks.tsx
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   └── validator.ts
│   │   │   ├── components/
│   │   │   ├── hooks.tsx
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   └── validator.ts
│   │   │
│   │   ├── matches/
│   │   │   ├── [id]/
│   │   │   │   ├── components/
│   │   │   │   ├── hooks.tsx
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   └── validator.ts
│   │   │   ├── components/
│   │   │   ├── hooks.tsx
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   └── validator.ts
│   │   │
│   │   ├── news/
│   │   │   ├── [id]/
│   │   │   │   ├── components/
│   │   │   │   │   ├── contentForm/
│   │   │   │   │   │   ├── contentFormData.tsx
│   │   │   │   │   │   └── contentFormSkeleton.tsx
│   │   │   │   │   ├── mediaForm/
│   │   │   │   │   │   ├── mediaFormData.tsx
│   │   │   │   │   │   └── mediaFormSkeleton.tsx
│   │   │   │   │   ├── contentForm.tsx
│   │   │   │   │   ├── mediaForm.tsx
│   │   │   │   │   └── stepperNav.tsx
│   │   │   │   ├── hooks/
│   │   │   │   ├── hooks.tsx
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   └── validator.ts
│   │   │   ├── components/
│   │   │   ├── hooks.tsx
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   └── validator.ts
│   │   │
│   │   ├── job-posts/
│   │   │   ├── [id]/
│   │   │   │   ├── components/
│   │   │   │   ├── hooks.tsx
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   └── validator.ts
│   │   │   ├── components/
│   │   │   ├── hooks.tsx
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   └── validator.ts
│   │   │
│   │   ├── applications/
│   │   │   ├── [id]/
│   │   │   │   ├── components/
│   │   │   │   ├── hooks.tsx
│   │   │   │   ├── layout.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── components/
│   │   │   ├── hooks.tsx
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   │
│   │   ├── inquiries/
│   │   │   ├── components/
│   │   │   ├── hooks.tsx
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   │
│   │   ├── programs/
│   │   │   ├── [id]/
│   │   │   │   ├── components/
│   │   │   │   ├── hooks.tsx
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   └── validator.ts
│   │   │   ├── components/
│   │   │   ├── hooks.tsx
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   └── validator.ts
│   │   │
│   │   ├── achievements/
│   │   │   ├── [id]/
│   │   │   │   ├── components/
│   │   │   │   ├── hooks.tsx
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   └── validator.ts
│   │   │   ├── components/
│   │   │   ├── hooks.tsx
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   └── validator.ts
│   │   │
│   │   ├── sponsors/
│   │   │   ├── [id]/
│   │   │   │   ├── components/
│   │   │   │   ├── hooks.tsx
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   └── validator.ts
│   │   │   ├── components/
│   │   │   ├── hooks.tsx
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   └── validator.ts
│   │   │
│   │   ├── faqs/
│   │   │   ├── [id]/
│   │   │   │   ├── components/
│   │   │   │   ├── hooks.tsx
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   └── validator.ts
│   │   │   ├── components/
│   │   │   ├── hooks.tsx
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   └── validator.ts
│   │   │
│   │   ├── offices/
│   │   │   ├── [id]/
│   │   │   │   ├── components/
│   │   │   │   ├── hooks.tsx
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   └── validator.ts
│   │   │   ├── components/
│   │   │   ├── hooks.tsx
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   └── validator.ts
│   │   │
│   │   ├── users/
│   │   │   ├── [id]/
│   │   │   │   ├── components/
│   │   │   │   ├── hooks.tsx
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   └── validator.ts
│   │   │   ├── components/
│   │   │   ├── hooks.tsx
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   └── validator.ts
│   │   │
│   │   └── site-settings/
│   │       ├── components/
│   │       ├── hooks.tsx
│   │       ├── layout.tsx
│   │       └── page.tsx
│   │
│   ├── (public)/                               # Public website
│   │   ├── hooks.tsx
│   │   ├── layout.tsx
│   │   │
│   │   ├── page.tsx                            # Homepage
│   │   │
│   │   ├── foundation/
│   │   │   ├── about/
│   │   │   │   ├── components/
│   │   │   │   ├── hooks.tsx
│   │   │   │   └── page.tsx
│   │   │   └── programs/
│   │   │       ├── components/
│   │   │       ├── hooks.tsx
│   │   │       └── page.tsx
│   │   │
│   │   ├── games/
│   │   │   ├── [id]/
│   │   │   │   ├── components/
│   │   │   │   ├── hooks.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── components/
│   │   │   ├── hooks.tsx
│   │   │   └── page.tsx
│   │   │
│   │   ├── teams/
│   │   │   ├── [id]/
│   │   │   │   ├── components/
│   │   │   │   ├── hooks.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── components/
│   │   │   ├── hooks.tsx
│   │   │   └── page.tsx
│   │   │
│   │   ├── talents/
│   │   │   ├── [id]/
│   │   │   │   ├── components/
│   │   │   │   ├── hooks.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── components/
│   │   │   ├── hooks.tsx
│   │   │   └── page.tsx
│   │   │
│   │   ├── matches/
│   │   │   ├── components/
│   │   │   ├── hooks.tsx
│   │   │   └── page.tsx
│   │   │
│   │   ├── news/
│   │   │   ├── [slug]/
│   │   │   │   ├── components/
│   │   │   │   ├── hooks.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── components/
│   │   │   ├── hooks.tsx
│   │   │   └── page.tsx
│   │   │
│   │   ├── career/
│   │   │   ├── talent/
│   │   │   │   ├── components/
│   │   │   │   ├── hooks.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   └── validator.ts
│   │   │   └── staff/
│   │   │       ├── components/
│   │   │       ├── hooks.tsx
│   │   │       ├── page.tsx
│   │   │       └── validator.ts
│   │   │
│   │   ├── offices/
│   │   │   ├── components/
│   │   │   ├── hooks.tsx
│   │   │   └── page.tsx
│   │   │
│   │   └── contact/
│   │       ├── components/
│   │       ├── hooks.tsx
│   │       ├── page.tsx
│   │       └── validator.ts
│   │
│   ├── login/
│   │   ├── components/
│   │   ├── hooks.tsx
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── validator.ts
│   │
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   └── template.tsx
│
├── assets/
│   ├── logo/
│   └── svg/
│
├── components/                                 # shared UI lintas route
│   ├── atoms/
│   │   ├── input/
│   │   │   └── index.tsx
│   │   ├── input-file/
│   │   │   └── index.tsx
│   │   ├── select/
│   │   │   └── index.tsx
│   │   ├── loader/
│   │   │   └── index.tsx
│   │   └── modal-warning/
│   │       └── index.tsx
│   └── molecules/
│       ├── datagrid/
│       │   └── index.tsx
│       ├── navbar/
│       │   └── index.tsx
│       ├── sidebar/
│       │   └── index.tsx
│       ├── pagination/
│       │   └── index.tsx
│       └── notification/
│           └── index.tsx
│
├── services/                                   # semua API hooks per domain
│   ├── auth/
│   │   ├── types.d.ts
│   │   ├── useLogin.ts
│   │   ├── useLogout.ts
│   │   ├── useProfile.ts
│   │   └── useTokenRefresh.ts
│   │
│   ├── users/
│   │   ├── types.d.ts
│   │   ├── useUserList.ts
│   │   ├── useUserById.ts
│   │   ├── useCreateUser.ts
│   │   ├── useUpdateUser.ts
│   │   └── useDeleteUser.ts
│   │
│   ├── talents/
│   │   ├── types.d.ts
│   │   ├── useTalentList.ts
│   │   ├── useTalentById.ts
│   │   ├── useCreateTalent.ts
│   │   ├── useUpdateTalent.ts
│   │   └── useDeleteTalent.ts
│   │
│   ├── teams/
│   │   ├── types.d.ts
│   │   ├── useTeamList.ts
│   │   ├── useTeamById.ts
│   │   ├── useCreateTeam.ts
│   │   ├── useUpdateTeam.ts
│   │   └── useDeleteTeam.ts
│   │
│   ├── team-members/
│   │   ├── types.d.ts
│   │   ├── useTeamMemberList.ts
│   │   ├── useTeamMemberById.ts
│   │   ├── useCreateTeamMember.ts
│   │   └── useDeleteTeamMember.ts
│   │
│   ├── games/
│   │   ├── types.d.ts
│   │   ├── useGameList.ts
│   │   ├── useGameById.ts
│   │   ├── useCreateGame.ts
│   │   ├── useUpdateGame.ts
│   │   └── useDeleteGame.ts
│   │
│   ├── game-roles/
│   │   ├── types.d.ts
│   │   ├── useGameRoleList.ts
│   │   ├── useGameRoleById.ts
│   │   ├── useCreateGameRole.ts
│   │   ├── useUpdateGameRole.ts
│   │   └── useDeleteGameRole.ts
│   │
│   ├── matches/
│   │   ├── types.d.ts
│   │   ├── useMatchList.ts
│   │   ├── useMatchById.ts
│   │   ├── useCreateMatch.ts
│   │   ├── useUpdateMatch.ts
│   │   └── useDeleteMatch.ts
│   │
│   ├── news/
│   │   ├── types.d.ts
│   │   ├── useNewsList.ts
│   │   ├── useNewsBySlug.ts
│   │   ├── useNewsById.ts
│   │   ├── useCreateNews.ts
│   │   ├── useUpdateNews.ts
│   │   └── useDeleteNews.ts
│   │
│   ├── media/
│   │   ├── types.d.ts
│   │   ├── useMediaList.ts
│   │   ├── useMediaById.ts
│   │   ├── useCreateMedia.ts
│   │   └── useDeleteMedia.ts
│   │
│   ├── job-posts/
│   │   ├── types.d.ts
│   │   ├── useJobPostList.ts
│   │   ├── useJobPostById.ts
│   │   ├── useCreateJobPost.ts
│   │   ├── useUpdateJobPost.ts
│   │   └── useDeleteJobPost.ts
│   │
│   ├── applications/
│   │   ├── types.d.ts
│   │   ├── useApplicationList.ts
│   │   ├── useApplicationById.ts
│   │   ├── useCreateApplication.ts
│   │   ├── useUpdateApplicationStatus.ts
│   │   └── useDeleteApplication.ts
│   │
│   ├── inquiries/
│   │   ├── types.d.ts
│   │   ├── useInquiryList.ts
│   │   ├── useInquiryById.ts
│   │   ├── useCreateInquiry.ts
│   │   ├── useUpdateInquiryRead.ts
│   │   └── useDeleteInquiry.ts
│   │
│   ├── programs/
│   │   ├── types.d.ts
│   │   ├── useProgramList.ts
│   │   ├── useProgramById.ts
│   │   ├── useCreateProgram.ts
│   │   ├── useUpdateProgram.ts
│   │   └── useDeleteProgram.ts
│   │
│   ├── achievements/
│   │   ├── types.d.ts
│   │   ├── useAchievementList.ts
│   │   ├── useAchievementById.ts
│   │   ├── useCreateAchievement.ts
│   │   ├── useUpdateAchievement.ts
│   │   ├── useDeleteAchievement.ts
│   │   ├── useAssignAchievementTalent.ts
│   │   └── useUnassignAchievementTalent.ts
│   │
│   ├── sponsors/
│   │   ├── types.d.ts
│   │   ├── useSponsorList.ts
│   │   ├── useSponsorById.ts
│   │   ├── useCreateSponsor.ts
│   │   ├── useUpdateSponsor.ts
│   │   └── useDeleteSponsor.ts
│   │
│   ├── faqs/
│   │   ├── types.d.ts
│   │   ├── useFaqList.ts
│   │   ├── useFaqById.ts
│   │   ├── useCreateFaq.ts
│   │   ├── useUpdateFaq.ts
│   │   └── useDeleteFaq.ts
│   │
│   ├── offices/
│   │   ├── types.d.ts
│   │   ├── useOfficeList.ts
│   │   ├── useOfficeById.ts
│   │   ├── useCreateOffice.ts
│   │   ├── useUpdateOffice.ts
│   │   └── useDeleteOffice.ts
│   │
│   ├── site-settings/
│   │   ├── types.d.ts
│   │   ├── useSiteSettings.ts
│   │   └── useUpdateSiteSettings.ts
│   │
│   ├── heroServices.ts                         # axios instance + interceptors
│   └── authServices.ts                         # helper set/get/clear token
│
├── providers/
│   └── queryProviders.tsx                      # TanStack Query provider
│
├── styles/
│   └── theme.ts                                # MUI custom theme
│
├── utils/
│   ├── response-type.d.ts                      # TResponseType, NetworkAPIError
│   ├── useDebounce.ts
│   └── globalErrorHandler.ts
│
└── middleware.ts                               # route protection
```

---

## 4. Konvensi Service (WAJIB diikuti)

Semua file di `services/` mengikuti 4 pola berikut. Jangan membuat pola lain.

### GET List

```ts
// services/talents/useTalentList.ts
import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TTalentList } from './types';

type TUseTalentList = {
  onSuccess?: (data: TTalentList[]) => void;
  onError?: (error: unknown) => void;
  params: {
    page: number;
    limit: number;
    search?: string;
    is_active?: boolean;
    game_id?: number;
  };
  enabled?: boolean;
};

const useTalentList = (props?: TUseTalentList) => {
  const useTalentListFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TTalentList[]>>(`/talents`, {
        params: {
          page: props?.params?.page,
          limit: props?.params?.limit,
          ...(props?.params?.search && { search: props.params.search }),
          ...(props?.params?.is_active !== undefined && { is_active: props.params.is_active }),
          ...(props?.params?.game_id && { game_id: props.params.game_id }),
        },
      });

      if (response.status !== 200) return;

      return response?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      toast.error(err?.response?.data?.message);
      throw err?.response?.data?.message;
    }
  };

  const query = useQuery({
    queryKey: ['useTalentList', props?.params],
    queryFn: useTalentListFn,
    enabled: props?.enabled ?? !!props?.params,
  });

  return { ...query };
};

export default useTalentList;
```

### GET By ID

```ts
// services/talents/useTalentById.ts
import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TTalentDetail } from './types';

type TUseTalentById = {
  onSuccess?: (data: TTalentDetail) => void;
  onError?: (error: unknown) => void;
  params: {
    id?: string | null;
  };
};

const useTalentById = (props?: TUseTalentById) => {
  const useTalentByIdFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TTalentDetail>>(
        `/talents/${props?.params?.id}`,
      );

      if (response.status !== 200) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      toast.error(err?.response?.data?.message);
      throw err?.response?.data?.message;
    }
  };

  const query = useQuery({
    queryKey: ['useTalentById', props?.params?.id],
    queryFn: useTalentByIdFn,
    retry: false,
    enabled: !!props?.params?.id && props?.params?.id !== '' && props?.params?.id !== null,
  });

  return { ...query };
};

export default useTalentById;
```

### POST (Create)

```ts
// services/talents/useCreateTalent.ts
import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TTalentForm } from '@/app/(private)/talents/[id]/validator';

type TUseCreateTalent = {
  onSuccess?: (data: TTalentForm) => void;
  onError?: (error: unknown) => void;
};

const useCreateTalent = (props?: TUseCreateTalent) => {
  const useCreateTalentFn = async (payload: TTalentForm) => {
    try {
      const response = await HeroServices.post<TResponseType<TTalentForm>>(`/cms/talents`, payload);

      if (response.status !== 201) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useCreateTalent'],
    mutationFn: useCreateTalentFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useCreateTalent;
```

### PATCH (Update)

```ts
// services/talents/useUpdateTalent.ts
import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TTalentForm } from '@/app/(private)/talents/[id]/validator';

type TUseUpdateTalent = {
  onSuccess?: (data: TTalentForm) => void;
  onError?: (error: unknown) => void;
};

const useUpdateTalent = (props?: TUseUpdateTalent) => {
  const useUpdateTalentFn = async ({
    id,
    payload,
  }: {
    id: string;
    payload: Partial<TTalentForm>;
  }) => {
    try {
      const response = await HeroServices.patch<TResponseType<TTalentForm>>(
        `/cms/talents/${id}`,
        payload,
      );

      if (response.status !== 200) return;

      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useUpdateTalent'],
    mutationFn: useUpdateTalentFn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useUpdateTalent;
```

### DELETE

```ts
// services/talents/useDeleteTalent.ts
import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';

type TUseDeleteTalent = {
  onSuccess?: (data: null) => void;
  onError?: (error: unknown) => void;
};

const useDeleteTalent = (props?: TUseDeleteTalent) => {
  const useDeleteTalentFn = async (id: string) => {
    try {
      const response = await HeroServices.delete<TResponseType<null>>(`/cms/talents/${id}`);

      if (response.status !== 200) return;

      return null;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useDeleteTalent'],
    mutationFn: useDeleteTalentFn,
    onSuccess: (response) => {
      props?.onSuccess?.(response ?? null);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error);
    },
  });

  return { ...mutation };
};

export default useDeleteTalent;
```

---

## 5. Konvensi Penamaan Service

| Konteks           | Format                                | Contoh                         |
| ----------------- | ------------------------------------- | ------------------------------ |
| File service      | `use` + PascalCase + aksi             | `useTalentList.ts`             |
| Query key         | string sama persis dengan nama fungsi | `'useTalentList'`              |
| Type props        | `TUse` + PascalCase nama hook         | `TUseTalentList`               |
| Type response     | `T` + PascalCase + konteks            | `TTalentList`, `TTalentDetail` |
| Type form/payload | `T` + PascalCase + `Form`             | `TTalentForm`                  |
| Fungsi inner      | nama hook + `Fn`                      | `useTalentListFn`              |

---

## 6. Konvensi hooks.tsx (Page-level Context)

Setiap route memiliki `hooks.tsx` yang berisi:

1. Satu custom hook sebagai logic orchestrator halaman
2. Context + Provider
3. Consumer hook

```ts
// app/(private)/talents/hooks.tsx
'use client';
import { createContext, useContext, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useDebounce } from '@/utils/useDebounce';
import useTalentList from '@/services/talents/useTalentList';
import useDeleteTalent from '@/services/talents/useDeleteTalent';
import { TTalentList } from '@/services/talents/types';
import { ColDef, ICellRendererParams } from '@ag-grid-community/core';

const useTalentManagement = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  const { data: dataTalentList, isPending: isLoadingTalentList } = useTalentList({
    params: { page, limit, search: debouncedSearch },
    enabled: true,
  });

  const { mutate: mutateDeleteTalent, isPending: isLoadingDeleteTalent } = useDeleteTalent({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useTalentList'] });
      toast.success('Talent berhasil dihapus');
    },
    onError: error => {
      toast.error(error as string);
    },
  });

  const talentColumnDefs = useMemo<ColDef<TTalentList>[]>(() => [
    // definisi kolom
  ], [page, limit]);

  return {
    dataTalentList,
    isLoadingTalentList,
    mutateDeleteTalent,
    isLoadingDeleteTalent,
    talentColumnDefs,
    page, setPage,
    limit, setLimit,
    search, setSearch,
    router,
  };
};

const TalentManagementContext = createContext<ReturnType<typeof useTalentManagement> | undefined>(
  undefined,
);

export const TalentManagementProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useTalentManagement();
  return <TalentManagementContext.Provider value={value}>{children}</TalentManagementContext.Provider>;
};

export const useTalentManagementContext = () => {
  const context = useContext(TalentManagementContext);
  if (context === undefined) {
    throw new Error('TalentManagementContext must be used within TalentManagementProvider');
  }
  return context;
};

export default useTalentManagementContext;
```

---

## 7. Konvensi validator.ts

Semua form validation menggunakan Zod. File `validator.ts` berisi schema + inferred type.

```ts
// app/(private)/talents/[id]/validator.ts
import { z } from 'zod';

export const talentFormSchema = z.object({
  ign: z.string().min(2, 'IGN minimal 2 karakter').max(50),
  rank: z.string().optional(),
  kda: z.number().positive('KDA harus positif').optional(),
  winrate: z.number().min(0).max(100, 'Winrate maksimal 100').optional(),
  bio: z.string().max(500).optional(),
  is_active: z.boolean().default(true),
});

export type TTalentForm = z.infer<typeof talentFormSchema>;
```

---

## 8. Konvensi Penamaan File & Folder

| Konteks             | Format                         | Contoh                       |
| ------------------- | ------------------------------ | ---------------------------- |
| Folder route        | kebab-case                     | `talent-management/`         |
| File komponen       | camelCase                      | `talentForm.tsx`             |
| Sub-folder komponen | camelCase                      | `informationForm/`           |
| File service        | camelCase dengan prefix `use`  | `useTalentList.ts`           |
| File hooks.tsx      | selalu `hooks.tsx`             | `hooks.tsx`                  |
| File validator      | selalu `validator.ts`          | `validator.ts`               |
| File constants      | selalu `constants.ts`          | `constants.ts`               |
| Type response       | PascalCase dengan prefix `T`   | `TTalentList`                |
| Context name        | PascalCase + `Context`         | `TalentManagementContext`    |
| Provider name       | PascalCase + `Provider`        | `TalentManagementProvider`   |
| Consumer hook       | `use` + PascalCase + `Context` | `useTalentManagementContext` |

---

## 9. Environment Variables

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

---

## 10. Response Type

```ts
// utils/response-type.d.ts
export type TResponseType<T> = {
  success: boolean;
  data: T;
  message?: string;
};

export type TResponsePaginated<T> = {
  success: boolean;
  data: {
    items: T[];
    total: number;
    page: number;
    limit: number;
    total_pages: number;
  };
  message?: string;
};

export type NetworkAPIError = {
  success: false;
  statusCode: number;
  message: string;
  errors?: unknown[];
};
```

---

## 11. Yang DILARANG

- ❌ Jangan panggil `HeroServices` langsung di komponen atau `hooks.tsx` — selalu lewat `services/`
- ❌ Jangan buat pola service selain 5 pola yang sudah didefinisikan di section 4
- ❌ Jangan ubah nama query key — harus sama persis dengan nama hook (misal `'useTalentList'`)
- ❌ Jangan gunakan `any` sebagai type
- ❌ Jangan buat form tanpa Zod schema di `validator.ts`
- ❌ Jangan taruh logic di `page.tsx` — semua logic ada di `hooks.tsx`
- ❌ Jangan gunakan `'use client'` di `page.tsx` — semua interaktivitas ada di komponen child
- ❌ Jangan simpan `accessToken` di `localStorage`
- ❌ Jangan hardcode URL API — selalu gunakan `process.env.NEXT_PUBLIC_API_URL`

