const gallery = [
  {
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800",
    title: "Celebration Cakes",
  },
  {
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800",
    title: "Dessert Creations",
  },
  {
    image:
      "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800",
    title: "French Pastries",
  },
  {
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800",
    title: "Fresh Bakery",
  },
];

function Gallery() {
  return (
    <section className="gallery section" id="gallery">
      <div className="section-heading">
        <p className="subtitle">MY CREATIONS</p>
        <h2>A Taste of My Work</h2>
        <p>
          A collection of desserts, pastries and bakery creations.
        </p>
      </div>

      <div className="gallery-grid">
        {gallery.map((item, index) => (
          <div className="gallery-card" key={index}>
            <img src={item.image} alt={item.title} />
            <div className="gallery-overlay">
              <h3>{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;