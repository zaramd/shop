import CategoriesContent from "../../../components/pages/categories/CategoriesContent";
import { CategoryDeleteProvider } from "../../../services/context/CategoryDeleteContext";

const Categories = () => {
  return (
    <CategoryDeleteProvider>
      <CategoriesContent />
    </CategoryDeleteProvider>
  );
};

export default Categories;
