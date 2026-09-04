import PageTitle from '../../../components/pages/PageTitle'
import TagIcon from '../../../components/icons/TagIcon'
import { Form, useParams } from 'react-router';
import { useGetSaleTag } from '../../../services/query/saleTags/SaleTagsQuery';
import { UndoIcon } from '../../../components/icons/UndoIcon';
import { Formik } from 'formik';
import type { CreateSaleTagManageProductsInterface } from '../../../services/interface/SaleTagInterface';
import { SaleTagManageProductsValidationSchema } from '../../../services/schemas/ValidationSchema';
import Btn from '../../../components/formComponent/btn/Btn';
import AddSquareIcon from '../../../components/icons/AddSquareIcon';
import MainCard from '../../../components/card/MainCard';
import LabeledToggleSwitchInput from '../../../components/formComponent/input/LabeledToggleSwitchInput';
import Refresh2Icon from '../../../components/icons/Refresh2Icon';

const ManageProducts = () => {
  const { id } = useParams();
  const saleTagId = Number(id);
  const { data: saleTag, isLoading } = useGetSaleTag(saleTagId);

  const handleSubmit = (data: CreateSaleTagManageProductsInterface) => {
    console.log(data)
  }

  return (
    <>
      {!saleTag && !isLoading && <div>item not found</div>}
      {isLoading && <div>loading</div>}
      {saleTag && !isLoading && (
        <section className="grid gap-2.5">
          <PageTitle
            icon={<TagIcon />}
            title={saleTag.name}
            to="/products/sale-tags"
            btnIcon={<UndoIcon />}
            btnTitle="return"
            isRetunBtn={true}
          />
          <Formik<CreateSaleTagManageProductsInterface>
            initialValues={{
              status: saleTag.status ?? "",
              special_start_at: saleTag.special_start_at ?? "",
              special_expire_at: saleTag.special_expire_at ?? "",
              items: saleTag.items ?? "",

            }}
            validationSchema={SaleTagManageProductsValidationSchema}
            onSubmit={(values) => handleSubmit(values)}
          >
            {({ errors, touched }) => (
              <Form className="grid gap-5 w-full">
                <MainCard>
                  <LabeledToggleSwitchInput
                    name="status"
                    title="status"
                    isRequired={true}
                    value={{ checked: "ACTIVE", unchecked: "INACTIVE" }}
                    error={
                      errors.status && touched.status ? errors.status : undefined
                    }
                    defaultValue={saleTag?.status == "ACTIVE"}
                  />
                </MainCard>
                <MainCard>
                  <div className='grid gap-5 p-5 bg-white rounded-md w-full'>
                    {/* SELECT DATE PART  */}
                    <div className='grid gap-2.5 grid-cols-2 items-center'>
                      {/* FROM PART  */}
                      <div className='flex items-center justify-between gap-2.5'>
                        <span>from</span>
                        <MainCard>
                          <div className='flex w-full justify-between'>
                            <span>time</span>
                            <div className='border'></div>
                          </div>
                        </MainCard>
                        <MainCard>
                          <div className='flex w-full justify-between'>
                            <span>date</span>
                            <div className='border'></div>
                          </div>
                        </MainCard>
                      </div>
                      {/* TO PART  */}
                      <div className='flex items-center justify-between gap-2.5'>
                        <span>to</span>
                        <MainCard>
                          <div className='flex w-full justify-between'>
                            <span>time</span>
                            <div className='border'></div>
                          </div>
                        </MainCard>
                        <MainCard>
                          <div className='flex w-full justify-between'>
                            <span>date</span>
                            <div className='border'></div>
                          </div>
                        </MainCard>
                      </div>
                    </div>
                    <Btn
                      title="update Price"
                      isLoading={false}
                      icon={<Refresh2Icon />}
                    />
                  </div>
                </MainCard>

              </Form>
            )}
          </Formik>
        </section>
      )}
    </>
  )
}

export default ManageProducts