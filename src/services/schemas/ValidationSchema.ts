import * as Yup from "yup";
import type { AttributeType } from "../interface/AttributeInterface";
import type { CategoryStatus } from "../interface/CategoryInterface";
import type {
  DiscountType,
  SaleTagManageProductsStatus,
} from "../interface/SaleTagInterface";
import {
  type SidebarType,
  type SidebarStatus,
  type SidebarSource,
  type ProductRelatedType,
  type ProductShippingType,
  type ProductStatuses,
} from "../interface/ProductInterface";

export const loginValidationSchema = Yup.object().shape({
  mobile: Yup.string().required("Mobile number is required"),
  password: Yup.string().required("Password is required"),
});

export const createColorValidationSchema = Yup.object().shape({
  name_en: Yup.string().required("Name is required"),
  icon_id: Yup.string().required("icon is required"),
});

export const AttributeValidationSchema = Yup.object().shape({
  name: Yup.string().required("name is required"),
  type: Yup.mixed<AttributeType | "">()
    .oneOf(["", "TEXT", "BOOLEAN", "SINGLE_OPTION", "MULTIPLE_OPTION"])
    .required("type is required"),
  is_filter: Yup.boolean().required("type is required"),
  icon_id: Yup.number().required("icon is required"),
  category_ids: Yup.array()
    .of(Yup.number().required("category is required"))
    .min(1, "category is required")
    .required("category is required"),
  options: Yup.array(
    Yup.object().shape({
      name_en: Yup.string().required("name is required"),
    }),
  ),
});

export const CategoryValidationSchema = Yup.object().shape({
  parent_id: Yup.number(),
  name: Yup.string().required("name is required"),
  slug: Yup.string().required("slug is required"),
  meta_title: Yup.string().required("meta title is required"),
  meta_keywords: Yup.array()
    .of(Yup.string().required("meta keywords is required"))
    .min(1, "meta keywords is required")
    .required("meta keywords is required"),
  meta_description: Yup.string().required("meta descrioption is required"),
  canonical: Yup.string().required("canonical is required"),
  status: Yup.mixed<CategoryStatus>()
    .oneOf(["ACTIVE", "INACTIVE"])
    .required("status is required"),
  icon_id: Yup.number().required("icon is required"),
  main_id: Yup.number().required("main is required"),
});

export const CreateGuaranateeValidationSchema = Yup.object().shape({
  name: Yup.string().required("name is required"),
});

export const BrandValidationSchema = Yup.object().shape({
  name_en: Yup.string().required("name is required"),
  slug: Yup.string().required("slug is required"),
  description: Yup.string().required("description is required"),
  meta_title: Yup.string().required("meta title is required"),
  meta_keywords: Yup.array()
    .of(Yup.string().required("meta keywords is required"))
    .min(1, "meta keywords is required")
    .required("meta keywords is required"),
  meta_description: Yup.string().required("meta descrioption is required"),
  canonical: Yup.string().required("canonical is required"),
  logo_id: Yup.number().required("icon is required"),
  category_ids: Yup.array()
    .of(Yup.number().required("category is required"))
    .required("category is required"),
});
export const createFeatureValidationSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  icon_id: Yup.string().required("icon is required"),
});
export const SaleTagValidationSchema = Yup.object().shape({
  name: Yup.string().required("name is required"),
  slug: Yup.string().required("slug is required"),
  meta_title: Yup.string().required("meta title is required"),
  meta_keywords: Yup.array()
    .of(Yup.string().required("meta keywords is required"))
    .min(1, "meta keywords is required")
    .required("meta keywords is required"),
  meta_description: Yup.string().required("meta descrioption is required"),
  canonical: Yup.string().required("canonical is required"),
  icon_id: Yup.number().required("icon is required"),
});
export const SaleTagManageProductsValidationSchema = Yup.object().shape({
  status: Yup.mixed<SaleTagManageProductsStatus>()
    .oneOf(["ACTIVE", "INACTIVE"])
    .required("status is required"),
  special_start_at: Yup.date(),
  special_expire_at: Yup.date(),
  items: Yup.array(
    Yup.object().shape({
      id: Yup.number().required("product is required"),
      price: Yup.number().required("product is required"),
      discount_type: Yup.mixed<DiscountType>()
        .oneOf(["AMOUNT", "PERCENT"])
        .required("discount type is required"),
      stock: Yup.number().required("stok is required"),
    }),
  ),
});
export const CreateProductStepCategoryValidationSchema = Yup.object().shape({
  category_ids: Yup.array()
    .of(Yup.number().required("category is required"))
    .min(1, "category is required")
    .required("category is required"),
});
export const CreateProductStepBasicInformationValidationSchema =
  Yup.object().shape({
    name_en: Yup.string().required("name is required"),
    slug: Yup.string().required("slug is required"),
    brand_id: Yup.number()
      .moreThan(0, "brand is required")
      .required("brand is required"),
    summary: Yup.string().required("summary is required"),
  });
export const CreateProductStepAttributesValidationSchema = Yup.object().shape({
  attributes: Yup.array()
    .min(1, "Attribute is required")
    .required("Attribute is required"),
});

export const CreateTextAttributeValidationSchema = Yup.object().shape({
  value: Yup.string()
    .max(50, "Maximum 50 characters")
    .required("Short Text is required"),
  summary_en: Yup.string()
    .max(100, "Maximum 100 characters")
    .required("Text is required"),
  content: Yup.string().required("Text is required"),
  is_default: Yup.boolean(),
});
export const CreateBooleanAttributeValidationSchema = Yup.object().shape({
  value: Yup.string().required("please select one item"),
});
export const CreateSingleOptionAttributeValidationSchema = Yup.object().shape({
  option_ids: Yup.array().min(1, "please select one item"),
  content: Yup.string().required("Text is required"),
});
export const CreateMultipleOptionAttributeValidationSchema = Yup.object().shape(
  {
    option_ids: Yup.array()
      .of(Yup.number())
      .min(1)
      .required("please select item"),
  },
);
export const CreateProductStepFeaturesValidationSchema = Yup.object().shape({
  feature_ids: Yup.array()
    .of(Yup.number().required("General Attribute is required"))
    .min(1, "General Attribute is required")
    .required("General Attribute is required"),
});
export const CreateProductStepColorsValidationSchema = Yup.object().shape({
  items: Yup.array()
    .of(
      Yup.object().shape({
        color_id: Yup.number().required("color is required"),
        main_id: Yup.number().required("color image is required"),
      }),
    )
    .min(1, "color is required"),
});
export const CreateProductStepStockValidationSchema = Yup.object().shape({
  items: Yup.array()
    .of(
      Yup.object().shape({
        guarantee_id: Yup.number().min(1).required("guarantee is required"),
        base_price: Yup.number().required("Final cost is required."),
        price: Yup.number().required("price is required."),
        discount_type: Yup.mixed<DiscountType>().oneOf(["AMOUNT", "PERCENT"]),
        discount_amount: Yup.number(),
        stock: Yup.number().min(1).required("stock is required"),
        max_qty: Yup.number().min(1),
      }),
    )
    .min(1, "color is required"),
});
export const CreateProductStepReviewValidationSchema = Yup.object().shape({
  review: Yup.string().required("review is required"),
});

export const CreateProductStepSidebarValidationSchema = Yup.object().shape({
  sidebares: Yup.array().of(
    Yup.object().shape({
      id: Yup.number(),
      type: Yup.mixed<SidebarType>().oneOf(["VIDEO", "BLOG"]),
      status: Yup.mixed<SidebarStatus>().oneOf(["ACTIVE", "INACTIVE"]),
      source: Yup.mixed<SidebarSource>().oneOf(["INSOURCE", "OUTSOURCE"]),
      priority: Yup.number(),
      title: Yup.string().required("title is required"),
      summary: Yup.string().required("summary is required"),
      link: Yup.string().required("link is required"),
      post_id: Yup.number().min(1).required("post is required"),
    }),
  ),
});
export const CreateProductStepSidebarOutsourceValidationSchema =
  Yup.object().shape({
    type: Yup.mixed<SidebarType>().oneOf(["VIDEO", "BLOG"]),
    title: Yup.string().required("title is required"),
    summary: Yup.string().required("summary is required"),
    link: Yup.string().url("Enter a valid Link").required("link is required"),
    poster_id: Yup.number()
      .min(1, "cover Image is required")
      .required("post is required"),
  });

export const CreateProductStepSidebarAddVideoValidationSchema =
  Yup.object().shape({
    source: Yup.mixed<SidebarSource>()
      .oneOf(["INSOURCE", "OUTSOURCE"])
      .required(),
    file: Yup.object()
      .nullable()
      .when("source", {
        is: "INSOURCE",
        then: (schema) => schema.required(),
      }),
    title: Yup.string().required("title is required"),
    link: Yup.string()
      .nullable()
      .when("source", {
        is: "OUTSOURCE",
        then: (schema) => schema.required(),
      }),
    poster_id: Yup.string()
      .nullable()
      .when("source", {
        is: "OUTSOURCE",
        then: (schema) => schema.required(),
      }),
  });

export const CreateProductStepSettingValidationSchema = Yup.object().shape({
  product_related_type: Yup.mixed<ProductRelatedType>().oneOf([
    "AUTO",
    "MANUAL",
    "SEMI_AUTO",
  ]),
  relative_ids: Yup.array(Yup.number()).when("product_related_type", {
    is: (value: string) => value == "MANUAL" || value == "SEMI_AUTO",
    then: (schema) => schema.min(1),
  }),
  relatable: Yup.boolean(),
  blog_related_type: Yup.mixed<ProductRelatedType>().oneOf([
    "AUTO",
    "MANUAL",
    "SEMI_AUTO",
  ]),
  blog_ids: Yup.array(Yup.number()).when("blog_related_type", {
    is: (value: string) => value == "MANUAL" || value == "SEMI_AUTO",
    then: (schema) => schema.min(1),
  }),
  blog_relatable: Yup.boolean(),
  commentable: Yup.boolean(),
  wishlistable: Yup.boolean(),
  in_stock_notificationable: Yup.boolean(),
  weight: Yup.number().required("Weight is required"),
  shipping_type: Yup.mixed<ProductShippingType>().oneOf([
    "MOTOR_DELIVERY",
    "TRUCK_DELIVERY",
  ]),
  comment_api: Yup.string(),
  point_amount: Yup.number().required("point amount is required"),
  meta_title: Yup.string().required("meta title is required"),
  meta_keywords: Yup.array()
    .of(Yup.string().required("meta keywords is required"))
    .min(1, "meta keywords is required")
    .required("meta keywords is required"),
  meta_description: Yup.string().required("meta descrioption is required"),
  canonical: Yup.string().required("canonical is required"),
  status: Yup.mixed<ProductStatuses>().oneOf([
    "DISABLED",
    "DRAFT",
    "PUBLISHED",
    "PUBLISHING",
  ]),
  publish_at: Yup.string().when("status", {
    is: "PUBLISHING",
    then: (schema) => schema.required("publishing time is required"),
  }),
});

export const CreatePublishAtValidationSchema = Yup.object().shape({
  publish_time: Yup.string().required("Time is required"),
  publish_date: Yup.string()
    .required("Date is required")
    .test("is-future", "Publish time must be in the future", function (value) {
      const { publish_time } = this.parent;
      if (!publish_time || !value) return true;
      return new Date(`${value}T${publish_time}`) > new Date();
    }),
});
