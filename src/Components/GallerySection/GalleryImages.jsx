const GalleryImages = () => {
  const images = [
    {
      src: "/GalleryImages/GalleryImage-1.jpeg",
      alt: "Support distribution",
    },
    {
      src: "/GalleryImages/GalleryImage-2.jpeg",
      alt: "Support distribution",
    },
    {
      src: "/GalleryImages/GalleryImage-3.jpeg",
      alt: "Support distribution",
    },
    {
      src: "/GalleryImages/GalleryImage-4.jpeg",
      alt: "Support distribution",
    },
    {
      src: "/GalleryImages/GalleryImage-5.jpeg",
      alt: "Support distribution",
    },
    {
      src: "/GalleryImages/GalleryImage-6.jpeg",
      alt: "Support distribution",
    },
    {
      src: "/GalleryImages/GalleryImage-18.jpeg",
      alt: "Support distribution",
    },
    {
      src: "/GalleryImages/GalleryImage-8.jpeg",
      alt: "Support distribution",
    },
    {
      src: "/GalleryImages/GalleryImage-17.jpeg",
      alt: "Support distribution",
    },
    {
      src: "/GalleryImages/GalleryImage-10.jpeg",
      alt: "Support distribution",
    },
    {
      src: "/GalleryImages/GalleryImage-11.jpeg",
      alt: "Support distribution",
    },
    {
      src: "/GalleryImages/GalleryImage-12.jpeg",
      alt: "Support distribution",
    },
    {
      src: "/GalleryImages/GalleryImage-13.jpeg",
      alt: "Support distribution",
    },
    {
      src: "/GalleryImages/GalleryImage-14.jpeg",
      alt: "Support distribution",
    },
    {
      src: "/GalleryImages/GalleryImage-19.jpeg",
      alt: "Support distribution",
    },
  ];

  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-360 mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e293b] tracking-tight">
            Gallery Highlights
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
            A visual journey of our efforts on the ground. From providing basic
            necessities to fostering community health, every picture tells a
            story of hope.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl bg-gray-200 shadow-md hover:shadow-2xl transition-all duration-500"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
              }}
            >
              <div className="aspect-4/3 overflow-hidden">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                <p className="text-white font-medium text-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  {image.alt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
};

export default GalleryImages;
