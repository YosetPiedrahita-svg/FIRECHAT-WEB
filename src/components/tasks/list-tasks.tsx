import { useTaskActions } from "@/hooks/use-task-actions";
import ItemsTask from "./items-task";
const ListTasks = () => {
  const { tasks } = useTaskActions();

  return (
    <div className="space-y-5">
      {tasks.map((task) => (
        <ItemsTask key={task.id} task={task}></ItemsTask>
      ))}
    </div>
  );
};
export default ListTasks;
