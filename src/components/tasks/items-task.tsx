import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "../ui/button";
import type { Task } from "@/Schemas/taskSchemas";
import { useTaskActions } from "@/hooks/use-task-actions";
import { useTransition } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface Props {
  task: Task;
}

const ItemsTask = ({ task }: Props) => {
  const { updateTaskCompletion, deleteTask } = useTaskActions();
  const [isLoading, startTransition] = useTransition();

  const handleUpdateCompleted = async () => {
    startTransition(async () => {
      try {
        await updateTaskCompletion(task.id);
        toast.success("Task completed correcty");
      } catch (e) {
        console.error(e);
        toast.error("An error has occurred , Task not Updated");
      }
    });
  };

  const handleDelete = async () => {
    startTransition(async () => {
      try {
        await deleteTask(task.id);
        toast.success("Task deleted correcty");
      } catch (e) {
        console.error(e);
        toast.error("An error has occurred; the task cannot be deleted.");
      }
    });
  };

  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle
            className={cn(
              "text-lg font-semibold",
              task.completed && "line-through text-gray-500",
            )}
          >
            {task.title}
          </CardTitle>

          <CardDescription>{`id : ${task.id}`}</CardDescription>

          <CardAction>
            <Button
              variant={"outline"}
              disabled={isLoading}
              onClick={handleUpdateCompleted}
            >
              Update
            </Button>
            <Button
              variant={"destructive"}
              disabled={isLoading}
              onClick={handleDelete}
            >
              Delete
            </Button>
          </CardAction>
        </CardHeader>
        {task.description && <CardContent>{task.description}</CardContent>}
        <CardFooter></CardFooter>
      </Card>
    </div>
  );
};
export default ItemsTask;
