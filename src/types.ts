export interface DataItem {
  id: string;
  label: string;
  value: number;
}

export interface Dataset {
  id: string;
  title: string;
  description: string;
  data: DataItem[];
}
