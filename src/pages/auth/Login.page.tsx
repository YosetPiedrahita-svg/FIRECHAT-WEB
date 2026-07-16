import { Link } from "react-router";

//* partes del formulario
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type loginSchemaType } from "@/lib/schemas/zod.schemas";

import ButtonEmailAuth from "@/components/ui/Button-email-auth";
import { useAuthActions } from "../../hooks/use-auth-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

//* partes del formulario
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { toast } from "sonner";

const LoginPage = () => {
  const { loading, login } = useAuthActions();

  //* 1 inicializar form con type y schema
  const form = useForm<loginSchemaType>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  //* 2 se ejecuta solo cuando es valido
  const FormSubmit = async (data: loginSchemaType) => {
    const response = await login(data);
    if (response.error?.code === "auth/invalid-login-credentials") {
      console.log(response.error);
      form.setError("password", {
        type: "manual",
        message: "invalid email or password",
      });

      form.setError("email", {
        type: "manual",
        message: "invalid email or password",
      });

      toast.error("Email or password incorrect");
    }
  };

  //* 3 envolver toda la interacción en el form para que el submit funcione
  return (
    <Card>
      <CardHeader>
        <CardTitle>Login</CardTitle>
        <CardDescription>Login with Google or Email</CardDescription>
      </CardHeader>

      <form id="form-login" onSubmit={form.handleSubmit(FormSubmit)}>
        <CardContent>
          <FieldGroup>
            //todo Campo Email
            <Controller
              //todo controler por cada componente del form
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  //todo cada elemento del campo en especifico
                  <FieldLabel htmlFor="form-login-email">Email</FieldLabel>
                  <Input
                    {...field}
                    id="form-login-email"
                    aria-invalid={fieldState.invalid}
                    placeholder="example@gmail.com"
                    autoComplete="email"
                  />
                  //todo errores
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-login-password">
                    Password
                  </FieldLabel>
                  <Input
                    {...field}
                    type="password"
                    id="form-login-password"
                    aria-invalid={fieldState.invalid}
                    placeholder="••••••••"
                    autoComplete="current-password"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
        </CardContent>

        <CardFooter className="flex-col gap-4">
          <Button type="submit" disabled={loading}>
            Login
          </Button>

          <ButtonEmailAuth type="login" loading={loading} />

          <p className="text-center text-sm text-muted-foreground">
            Don't have an account?
            <Link to="/auth/Register">
              <Button
                variant="link"
                className="p-0 h-auto font-normal"
                disabled={loading}
              >
                Register
              </Button>
            </Link>
          </p>
        </CardFooter>
      </form>
    </Card>
  );
};

export default LoginPage;
