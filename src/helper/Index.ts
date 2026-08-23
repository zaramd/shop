import type { CategoryInterface } from "../services/interface/CategoryInterface";

export const CommentStatusPretiffier = (status: string) => {
  switch (status) {
    case "PENDING":
      return "Awaiting approval";
    case "APPROVED":
      return "approved";
    case "REJECTED":
      return "rejected";
    case "SPAM":
      return "spam";
    default:
      return "unknown";
  }
};

export function filterCategories(
  categories: CategoryInterface[],
  searchTerm: string,
): CategoryInterface[] {
  if (!searchTerm.trim()) return categories;

  const lowerSearch = searchTerm.toLowerCase();

  return categories.reduce<CategoryInterface[]>((result, category) => {
    const isMatch = category.name.toLowerCase().includes(lowerSearch);

    const filteredChildren = category.children
      ? filterCategories(category.children, searchTerm)
      : [];

    if (isMatch || filteredChildren.length > 0) {
      result.push({
        ...category,
        children: isMatch ? category.children : filteredChildren,
      });
    }

    return result;
  }, []);
}
