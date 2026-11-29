import React, {
    createContext,
    useContext,
    useState,
    type ReactNode,
  } from 'react';
  import { initialTasks, type Task } from '../data/tasks';
  
  type TasksContextType = {
    tasks: Task[];
    addTask: (title: string) => void;
    deleteTask: (id: number) => void;
    toggleTask: (id: number) => void;
  };
  
  const TasksContext = createContext<TasksContextType | undefined>(undefined);
  
  type TasksProviderProps = {
    children: ReactNode;
  };
  
  export function TasksProvider({ children }: TasksProviderProps) {
    const [tasks, setTasks] = useState<Task[]>(initialTasks);
  
    const addTask = (title: string) => {
      const newTask: Task = {
        id: Date.now(),
        title: title.trim(),
        description: '',
        completed: false,
      };
  
      setTasks((currentTasks) => [...currentTasks, newTask]);
    };
  
    const deleteTask = (id: number) => {
      setTasks((currentTasks) =>
        currentTasks.filter((task) => task.id !== id)
      );
    };
  
    const toggleTask = (id: number) => {
      setTasks((currentTasks) =>
        currentTasks.map((task) =>
          task.id === id
            ? { ...task, completed: !task.completed }
            : task
        )
      );
    };
  
    return (
      <TasksContext.Provider
        value={{ tasks, addTask, deleteTask, toggleTask }}
      >
        {children}
      </TasksContext.Provider>
    );
  }
  
  export function useTasks(): TasksContextType {
    const context = useContext(TasksContext);
  
    if (context === undefined) {
      throw new Error('useTasks must be used inside TasksProvider');
    }
  
    return context;
  }