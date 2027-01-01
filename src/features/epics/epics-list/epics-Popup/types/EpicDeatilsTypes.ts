export type EpicDetailsTyes = {
  title: string;
  id: string;
  description: string;
  deadline: string;
  created_at: string;
  epic_number: number;
  assignee: {
    name: string;
  };
  created_by: {
    name: string;
  };
};
