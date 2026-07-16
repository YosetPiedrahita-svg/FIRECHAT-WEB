import { Suspense } from "react";
import ListTasks from "@/components/tasks/list-tasks";
import FormTasks from "@/components/tasks/form-tasks";
const TaskPage = () => {
  return (
    <div className="space-y-8">
      <h1>tasks</h1>
      <FormTasks />
      <Suspense fallback={<div>loading tasks...</div>}>
        <ListTasks />
      </Suspense>
    </div>
  );
};
export default TaskPage;
