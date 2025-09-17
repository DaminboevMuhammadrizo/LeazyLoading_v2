import { useEffect, useRef, useState } from "react";

const BATCH_SIZE = 20;

const generateRandomImageUrls = (count) => {
  return Array.from({ length: count }, () => {
    const randomId = Math.floor(Math.random() * 1000);
    return `https://picsum.photos/id/${randomId}/300/200`;
  });
};

function App() {
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const loaderRef = useRef(null);

  const loadMoreImages = () => {
    setIsLoading(true);
    const newImages = generateRandomImageUrls(BATCH_SIZE);
    setImages((prev) => [...prev, ...newImages]);
    setIsLoading(false);
  };

  useEffect(() => {
    loadMoreImages(); // Initial load
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoading) {
          loadMoreImages();
        }
      },
      {
        rootMargin: "100px",
      }
    );

    const currentLoader = loaderRef.current;
    if (currentLoader) {
      observer.observe(currentLoader);
    }

    return () => {
      if (currentLoader) observer.unobserve(currentLoader);
    };
  }, [isLoading]);

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <h1 className="text-3xl font-bold text-center mb-8">Infinite Scroll Imgs</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((url, idx) => (
          <img
            key={idx}
            src={url}
            alt={`Rasm ${idx}`}
            className="w-full h-auto rounded shadow-md transition-transform duration-200 hover:scale-105"
            loading="lazy"
          />
        ))}
      </div>
      <div ref={loaderRef} className="h-20 flex justify-center items-center">
        <p className="text-gray-500">Yuklanmoqda...</p>
      </div>
    </div>
  );
}

export default App;





/*

git remote add origin https://github.com/DaminboevMuhammadrizo/LeazyLoading_v2.git
git branch -M main
git push -u origin main

*/
