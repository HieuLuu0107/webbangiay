import "../css/Featured.css";

function Featured() {
  return (
    <section className="featured">
      <h2>Nổi bật</h2>

      <div className="featured-grid">
        <div className="featured-card">
          <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop" />

          <div className="featured-info">
            <p>Xu hướng</p>

            <h3>Nike Air Force 1</h3>

            <button>Cửa hàng</button>
          </div>
        </div>

        <div className="featured-card">
          <img src="https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=1200&auto=format&fit=crop" />

          <div className="featured-info">
            <p>Thể thao</p>

            <h3>Air Max Collection</h3>

            <button>Cửa hàng</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Featured;
