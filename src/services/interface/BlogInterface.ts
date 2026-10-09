import type { FileInterface } from "./Interfaces";

export interface BlogSummaryInterface {
  id: number;
  name: string;
  slug: string;
  media: {
    main: FileInterface;
  };
}
