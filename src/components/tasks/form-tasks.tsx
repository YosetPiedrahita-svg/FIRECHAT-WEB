import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { taskSchema, type taskSchemaType } from "@/lib/schemas/zod.schemas";
import { useTaskActions } from "@/hooks/use-task-actions";
import { useTransition } from "react";
import { toast } from "sonner";

export function FormTasks() {
  const [isLoading, startTransition] = useTransition();
  const { createTask } = useTaskActions();
  const form = useForm<taskSchemaType>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: "",
      descripcion: "",
    },
  });

  const formSubmit = async (data: taskSchemaType) => {
    startTransition(async () => {
      try {
        await createTask(data);
        toast.success("Created new Task with exit");
      } catch (e) {
        console.error(e);
        toast.error("error created task ");
      }
    });
  };

  return (
    <Card className="w-full sm:max-w-md">
      <CardHeader>
        <CardTitle>Create task</CardTitle>
        <CardDescription>
          {isLoading ? "Loading new task" : "Create a new task"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form id="form-newTask" onSubmit={form.handleSubmit(formSubmit)}>
          <FieldGroup>
            <Controller
              name="title"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-newTask-title">Title</FieldLabel>
                  <Input
                    {...field}
                    id="form-newTask-title"
                    aria-invalid={fieldState.invalid}
                    autoComplete="task"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="description"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-newTask-description">
                    Descripcion
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-newTask-description"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <Field orientation="horizontal">
          <Button
            type="button"
            variant="outline"
            onClick={() => form.reset()}
            disabled={isLoading}
          >
            Reset
          </Button>
          <Button type="submit" form="form-newTask">
            Create Task
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}
export default FormTasks;
