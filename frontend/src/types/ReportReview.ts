export interface ReportReview {
  id: number;

  employee: {
    id: number;

    fullName: string;

    email: string;
  };

  project: {
    id: number;

    name: string;
  };

  weekStartDate: string;

  weekEndDate: string;

  tasksCompleted: string;

  tasksPlanned: string;

  blockers: string;

  hoursWorked: number;

  status: string;

  managerComment?: string;
}
