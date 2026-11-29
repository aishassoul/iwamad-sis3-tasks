export type Task = {
    id: number;
    title: string;
    description: string;
    completed: boolean;
  };
  
  export const initialTasks: Task[] = [
    {
      id: 1,
      title: 'Complete university assignment',
      description: 'Finish the React Native project',
      completed: false,
    },
    {
      id: 2,
      title: 'Read course materials',
      description: 'Review Week 11 lecture notes',
      completed: false,
    },
    {
      id: 3,
      title: 'Plan the week',
      description: 'Organize study tasks and deadlines',
      completed: true,
    },
  ];