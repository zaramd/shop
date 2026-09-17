import { useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router";
import { useEditGuarantee, useGetGuarantee } from "../../../services/query/guarantees/GuaranteesQuery";
import type { CreateGuaranteeInterface } from "../../../services/interface/GuaranteeInterface";
import PageTitle from "../../../components/pages/PageTitle";
import MedalIcon from "../../../components/icons/MedalIcon";
import { UndoIcon } from "../../../components/icons/UndoIcon";
import MainCard from "../../../components/card/MainCard";
import { Form, Formik } from "formik";
import { CreateGuaranateeValidationSchema } from "../../../services/schemas/ValidationSchema";
import { LabeledInput } from "../../../components/formComponent/input/LabeledInput";
import Btn from "../../../components/formComponent/btn/Btn";
import AddSquareIcon from "../../../components/icons/AddSquareIcon";

const EditGuarantee = () => {
    const { id } = useParams<{ id: string }>();
    const guaranteeId = Number(id);
    const queryClient = useQueryClient();
    const navigate = useNavigate();
    const { data: guarantee, isLoading } = useGetGuarantee(guaranteeId);
    const { mutate, isPending } = useEditGuarantee();
    const handleSubmit = (data: CreateGuaranteeInterface) => {
        mutate(
            {
                guaranteeId,
                data,
            },
            {
                onSuccess: () => {
                    queryClient.invalidateQueries({
                        queryKey: ["guarantee", id],
                    });
                    queryClient.invalidateQueries({
                        queryKey: ["guarantees"],
                    });
                    navigate("/products/guarantees");
                },
            },
        );
    };
    return (
        <section className="grid gap-5">
            <PageTitle
                icon={<MedalIcon />}
                title="Edit Guarantee"
                to="/products/guarantees"
                btnIcon={<UndoIcon />}
                btnTitle="return"
                isRetunBtn={true}
            />
            <MainCard>
                {isLoading ? (
                    <div>loading</div>
                ) : (
                    <Formik<CreateGuaranteeInterface>
                        initialValues={{
                            name: guarantee?.name ?? "",
                        }}
                        validationSchema={CreateGuaranateeValidationSchema}
                        onSubmit={(values) => handleSubmit(values)}
                    >
                        {({ errors, touched }) => (
                            <Form className="grid w-full">
                                <LabeledInput
                                    title="Guarantee's name"
                                    name="name"
                                    placeHolder="For Example: amazone"
                                    isRequired={true}
                                    error={
                                        errors.name && touched.name ? errors.name : undefined
                                    }
                                />
                                <Btn
                                    title="Save Guarantee"
                                    isLoading={isPending}
                                    icon={<AddSquareIcon />}
                                />
                            </Form>
                        )}
                    </Formik>)}
            </MainCard>
        </section>
    )
}

export default EditGuarantee