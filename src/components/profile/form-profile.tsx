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
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { useProfileActions } from "@/hooks/use-profile-actions";
import {
  profileSchema,
  type profileSchemaType,
} from "@/lib/schemas/zod.schemas";
import { useUser } from "reactfire";
import { useEffect } from "react";
import { toast } from "sonner";

const FormProfile = () => {
  const { loading, updateUserProfile } = useProfileActions();
  const { data: user } = useUser();

  const form = useForm<profileSchemaType>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      displayName: "",
      photoURL: undefined,
    },
  });

  useEffect(() => {
    if (user) {
      form.reset({
        displayName: user?.displayName || "",
        photoURL: user?.photoURL || undefined,
      });
    }
  }, [user, form]);

  const FormSubmit = async (data: profileSchemaType) => {
    const response = await updateUserProfile({
      displayName: data?.displayName,
      photoURL: data?.photoURL,
    });
    if (response.success) {
      console.log("data actualized", user?.displayName, user?.photoURL);
      toast.success("data actualized");
    } else {
      toast.error("an Error ocurred");
    }
  };
  return (
    <Card className="w-full sm:max-w-md">
      <CardHeader>
        <CardTitle>Profile </CardTitle>
        <CardDescription>Update your info</CardDescription>
      </CardHeader>
      <CardContent>
        <form id="form-profile-update" onSubmit={form.handleSubmit(FormSubmit)}>
          <FieldGroup>
            <Controller
              name="displayName"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={"form-profile-update-displayName"}>
                    name
                  </FieldLabel>
                  <Input
                    {...field}
                    id={"form-profile-update-displayName"}
                    aria-invalid={fieldState.invalid}
                    placeholder=""
                    autoComplete="username"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="photoURL"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={"form-profile-update-photoURL"}>
                    foto
                  </FieldLabel>
                  <Input
                    {...field}
                    id={"form-profile-update-photoURL"}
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
        <Button type="submit" form="form-profile-update" disabled={loading}>
          Update
        </Button>
      </CardFooter>
    </Card>
  );
};
export default FormProfile;
