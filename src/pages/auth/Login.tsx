import LoginIcon from "../../components/icons/LoginIcon";
import LoginInput from "../../components/formComponent/input/LoginInput";
import Btn from "../../components/formComponent/btn/Btn";
import ArrowRightIcon from "../../components/icons/ArrowRightIcon";
import { useState } from "react";
import ModalLayout from "../../components/modal/ModalLayout";
import { useLogin } from "../../services/query/auth/Auth";
import { useNavigate } from "react-router";
import { Formik, Form } from "formik";
import { loginValidationSchema } from "../../services/schemas/ValidationSchema";

const Login = () => {
  const { mutate, isPending } = useLogin();
  const navigate = useNavigate();
  const [modalIsOpen, setModalIsOpen] = useState<boolean>(false);

  const handleSubmit = (data: { mobile: string; password: string }) => {
    mutate(
      {
        mobile_number: Number(data.mobile),
        password: data.password,
      },
      {
        onSuccess: () => {
          navigate("/");
        },
      },
    );
  };

  return (
    <>
      <section className="bg-surface h-screen overflow-hidden w-full">
        <div className="container flex bg-white h-screen gap-3.5 justify-center items-center">
          <div className="grid gap-6 w-132">
            <span className="font-medium text-lg leading-1 text-text-black">
              Login to the user panel:
            </span>
            <Formik
              initialValues={{
                mobile: "",
                password: "",
              }}
              validationSchema={loginValidationSchema}
              onSubmit={(values) => handleSubmit(values)}
            >
              {({ errors, touched }) => (
                <Form className="grid ">
                  <LoginInput
                    name="mobile"
                    error={
                      errors.mobile && touched.mobile
                        ? errors.mobile
                        : undefined
                    }
                    type="number"
                    placeHolder="Mobile number"
                  />
                  <LoginInput
                    name="password"
                    error={
                      errors.password && touched.password
                        ? errors.password
                        : undefined
                    }
                    type="password"
                    placeHolder="password"
                  />

                  <Btn title="login" isLoading={isPending} />
                </Form>
              )}
            </Formik>

            <button
              onClick={() => setModalIsOpen(true)}
              className="flex items-center gap-1.5 text-primary-dark hover:text-primary-light"
            >
              <span className="font-semibold leading-5.25 text-md">
                I am the site admin but I forgot my password :D
              </span>
              <ArrowRightIcon />
            </button>
          </div>
          <LoginIcon />
        </div>
      </section>
      <ModalLayout
        isOpen={modalIsOpen}
        onClose={() => setModalIsOpen(false)}
        title={null}
      >
        <div className="grid gap-5 w-85">
          <h1 className="font-bold text-4xl text-black-80">LOGO</h1>
          <div className="grid gap-5 bg-white rounded-lg p-5 text-left">
            <span className="font-semibold text-md leading-5 tracking-[0.5%] text-black-80">
              Why? You're the admin
            </span>
            <span className="font-normal text-sm leading-5 tracking-[0.5%] text-primary-primary">
              It's already done, no problem, leave your number and they'll
              coordinate it for you.
            </span>
            <LoginInput
              name=""
              type="number"
              placeHolder="Enter your mobile number."
            />

            <Btn title="Confirm number" isLoading={false} />
          </div>
        </div>
      </ModalLayout>
    </>
  );
};

export default Login;
