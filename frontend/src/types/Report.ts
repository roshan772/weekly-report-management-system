export interface WeeklyReport {
  id: number;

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
}
