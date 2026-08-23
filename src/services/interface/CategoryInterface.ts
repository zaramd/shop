type CategoryLevel = 1 | 2 | 3;
export interface CategoryInterface {
  id: number;
  name: string;
  level: CategoryLevel;
  children: CategoryInterface[];
}

export interface CategorySummaryInterface {
  id: number;
  name: string;
}
