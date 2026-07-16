import type { Task } from "@/Schemas/taskSchemas";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import { useFirestore, useUser, useFirestoreCollectionData } from "reactfire";

export const useTaskActions = () => {
  const { data: user } = useUser();
  const db = useFirestore();
  const taskCollectionRef = collection(db, "Task");

  //* querys
  const tasksQuery = query(taskCollectionRef, where("userId", "==", user!.uid));

  //* es quien hace la consukla y trae los datos como arreglo
  const { status, data: tasks } = useFirestoreCollectionData(tasksQuery, {
    idField: "id",
    suspense: true,
  });

  //* create task
  const createTask = async (data: { title: string; descripction?: string }) => {
    const newTask = {
      ...data,
      completed: false,
      userId: user!.uid,
    };

    return await addDoc(taskCollectionRef, newTask);
  };

  //* delete task
  const deleteTask = async (taskId: string) => {
    const taskdoc = doc(taskCollectionRef, taskId);
    return await deleteDoc(taskdoc);
  };

  //* actualizar el estado del completed
  const updateTaskCompletion = async (taskId: string) => {
    const task = tasks.find((task) => task.id === taskId);
    if (!task) {
      console.error("Task not Found");
      throw new Error("inexistent task");
    }
    const taskdoc = doc(taskCollectionRef, taskId);
    return await updateDoc(taskdoc, { completed: !task.completed });
  };
  return {
    tasks: tasks as Task[],
    status,
    createTask,
    deleteTask,
    updateTaskCompletion,
  };
};
