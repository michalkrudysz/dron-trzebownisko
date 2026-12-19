type Source = {
  nameSource: string;
  url: string;
};

type PhotoDetails = {
  altEN: string;
  dateOfPhoto: number;
  curiosityPL: string;
  curiosityEN: string;
};

export type MunicipalityPhoto = PhotoDetails & {
  img: string;
  alt: string;
  sources?: readonly Source[];
};

export type PortfolioPhoto = PhotoDetails & {
  imgUrl: string;
  altPL: string;
  sources: readonly Source[];
};
