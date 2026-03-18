"use client";

import { useEffect, useState } from "react";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
    useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  async function loadProducts() {
    const res = await fetch("/api/products");
    const data = await res.json();
    setProducts(data);
  }

  async function addProduct(e) {
    e.preventDefault();

    await fetch("/api/products", {
      method: "POST",
      body: JSON.stringify({
        name,
        price
      })
    });

    setName("");
    setPrice("");

    loadProducts();

    const modal = bootstrap.Modal.getInstance(
      document.getElementById("productModal")
    );

    modal.hide();
  }

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div className="container">

      <div className="d-flex justify-content-between mb-3">

        <h2>Daftar Produk</h2>

        <button
          className="btn btn-primary"
          data-bs-toggle="modal"
          data-bs-target="#productModal"
        >
          Tambah Produk
        </button>

      </div>

      <div className="card">
        <div className="card-body">

          <table className="table table-striped">

            <thead>
              <tr>
                <th>Nama Produk</th>
                <th>Harga</th>
              </tr>
            </thead>

            <tbody>

              {products.map((p) => (
                <tr key={p.id}>
                  <td>{p.name}</td>
                  <td>Rp {p.price}</td>
                </tr>
              ))}

            </tbody>

          </table>

        </div>
      </div>


      {/* MODAL */}

      <div
        className="modal fade"
        id="productModal"
        tabIndex="-1"
      >

        <div className="modal-dialog">

          <div className="modal-content">

            <div className="modal-header">
              <h5 className="modal-title">
                Tambah Produk
              </h5>

              <button
                className="btn-close"
                data-bs-dismiss="modal"
              />
            </div>

            <form onSubmit={addProduct}>

              <div className="modal-body">

                <div className="mb-3">

                  <label className="form-label">
                    Nama Produk
                  </label>

                  <input
                    className="form-control"
                    value={name}
                    onChange={(e) =>
                      setName(e.target.value)
                    }
                    required
                  />

                </div>

                <div className="mb-3">

                  <label className="form-label">
                    Harga
                  </label>

                  <input
                    type="number"
                    className="form-control"
                    value={price}
                    onChange={(e) =>
                      setPrice(e.target.value)
                    }
                    required
                  />

                </div>

              </div>

              <div className="modal-footer">

                <button
                  type="button"
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                >
                  Batal
                </button>

                <button
                  type="submit"
                  className="btn btn-primary"
                >
                  Simpan
                </button>

              </div>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}