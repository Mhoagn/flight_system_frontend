export default function HomePage() {
  return (
    <main className="container">
      <header className="site-header">
        <a className="brand" href="/">Flight Booking Demo</a>
        <nav aria-label="Điều hướng chính">
          <a href="#search">Tìm chuyến bay</a>
          <a href="#about">Giới thiệu</a>
        </nav>
      </header>

      <section className="hero" id="search">
        <span className="eyebrow">DỰ ÁN MÔ PHỎNG</span>
        <h1>Hành trình của bạn bắt đầu ở đây.</h1>
        <p>Tìm chuyến bay, chọn ghế và theo dõi vé trong một quy trình đặt chỗ mô phỏng.</p>
        <div className="search-panel">
          <h2>Tìm chuyến bay</h2>
          <p>Biểu mẫu tìm kiếm sẽ kết nối với API Spring Boot khi chức năng chuyến bay sẵn sàng.</p>
          <div className="fields">
            <label>Nơi đi<input type="text" placeholder="Thành phố khởi hành" disabled /></label>
            <label>Nơi đến<input type="text" placeholder="Thành phố đến" disabled /></label>
            <label>Ngày bay<input type="date" disabled /></label>
            <label>Hành khách<input type="number" value="1" disabled readOnly /></label>
          </div>
          <button type="button" disabled>Tìm chuyến bay</button>
        </div>
      </section>

      <section className="notice" id="about">
        <h2>Thông tin về bản mô phỏng</h2>
        <p>Ứng dụng không đặt chỗ, thu tiền hay phát hành vé thật với hãng bay. Trạng thái ghế, thanh toán và vé sẽ được xác nhận bởi backend.</p>
      </section>
    </main>
  );
}
