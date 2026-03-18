import "bootstrap/dist/css/bootstrap.min.css";

export default function RootLayout({ children }) {
  return (
    <html>
      <body className="bg-light">

        <div className="d-flex min-vh-100">

          <aside className="bg-dark text-white p-4" style={{width:"250px"}}>
            <h4 className="mb-4">POS Vinext</h4>

            <ul className="nav flex-column">
              <li className="nav-item">
                <a className="nav-link text-white" href="/">Dashboard</a>
              </li>

              <li className="nav-item">
                <a className="nav-link text-white" href="/products">Produk</a>
              </li>
            </ul>
          </aside>

          <main className="flex-fill p-4">
            {children}
          </main>

        </div>

      </body>
    </html>
  );
}