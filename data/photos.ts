interface Source {
  nameSource: string;
  url: string;
}

interface PhotoDetails {
  altEN: string;
  dateOfPhoto: number;
  curiosityPL: string;
  curiosityEN: string;
}

export interface MunicipalityPhoto extends PhotoDetails {
  img: string;
  alt: string;
  sources?: readonly Source[];
}

export interface PortfolioPhoto extends PhotoDetails {
  imgUrl: string;
  altPL: string;
  sources: readonly Source[];
}
