export type TApplicationList = {
  id: string;
  type: string;
  job_post_id: string | null;
  name: string;
  email: string;
  ign: string;
  rank: string;
  status: string;
  notes: string | null;
  created_at: string;
  updated_at: string;
};

export type TApplicationDetail = TApplicationList & {
  job_post: {
    id: string;
    title: string;
  } | null;
};
