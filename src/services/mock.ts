export interface ITreeItem {
  name: string;
  children?: ITreeItem[];
  isFavorite?: boolean;
  isRecomend?: boolean;
}

export interface IData {
  tree: ITreeItem[];
}

export const getData = (): IData => ({
  tree: [
    { name: "Папка 1", isFavorite: true, children: [] },
    {
      name: "Папка 2",
      isFavorite: true,
      children: [
        { name: "Файл 2-1.txt" },
        { name: "Файл 2-2.txt" },
        { name: "Файл 2-3.txt" },
        { name: "Файл 2-4.txt" },
        { name: "Файл 2-5.txt" },
      ],
    },
    { name: "Папка 3", children: [], isRecomend: true },
    { name: "Папка 4", isFavorite: true, children: [] },
    { name: "Папка 5", isFavorite: true, children: [] },
    { name: "Файл 1.txt" },
    { name: "Файл 2.txt" },
    { name: "Файл 3.txt", isRecomend: true },
    { name: "Файл 4.txt" },
    { name: "Файл 5.txt" },
  ],
});

export const getFavorite = () => {
  const data = getData();
  return data.tree.filter((item) => item.isFavorite);
};

export const getRecomended = () => {
  const data = getData();
  return data.tree.filter((item) => item.isRecomend);
};
