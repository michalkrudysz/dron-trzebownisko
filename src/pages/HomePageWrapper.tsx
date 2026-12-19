import { Suspense, useEffect, useState } from "react";
import Loading from "./Loading";
import HomePage from "./HomePage";
import cacheImages from "../utils/imageLoader";
import REFERENCES from "../../data/references";

const HomePageWrapper = () => {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    async function preloadImages() {
      const imageSrcs = REFERENCES.reduce<string[]>((acc, ref) => {
        if (ref.logo) acc.push(ref.logo);
        if (ref.referenceImage) acc.push(ref.referenceImage);
        return acc;
      }, []);

      try {
        await cacheImages(imageSrcs);
        setIsReady(true);
      } catch (error) {
        console.error("Problem z załadowaniem obrazków.", error);
      }
    }

    void preloadImages();
  }, []);

  if (!isReady) {
    return <Loading />;
  }

  return (
    <Suspense fallback={<Loading />}>
      <HomePage />
    </Suspense>
  );
};

export default HomePageWrapper;
