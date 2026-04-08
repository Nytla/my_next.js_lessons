export interface IPageItem {
    _id: string;
    alias: string
    title: string
    category: string
}

export interface ICategoryItem {
  _id: {
    secondaryCategory: string
  };
  pages: IPageItem[]
}