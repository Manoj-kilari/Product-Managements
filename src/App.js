import React, { useState, useMemo, useEffect } from 'react';
import { Search, Plus, Edit2, Grid, List } from 'lucide-react';

const initialProducts = [
  { "id": 1, "name": "Wireless Mouse", "price": 799, "category": "Electronics", "stock": 25, "description": "A smooth and responsive wireless mouse with ergonomic design.", "createdAt": "2025-06-12T10:30:00Z", "isActive": true, "tags": ["accessories", "wireless", "mouse"] },
  { "id": 2, "name": "Bluetooth Headphones", "price": 2499, "category": "Electronics", "stock": 10, "description": "Noise-cancelling over-ear headphones with deep bass.", "createdAt": "2025-05-20T14:15:00Z", "isActive": true, "tags": ["audio", "wireless", "music"] },
  { "id": 3, "name": "Office Chair", "price": 5499, "category": "Furniture", "stock": 5, "description": "Ergonomic office chair with adjustable height and lumbar support.", "createdAt": "2025-03-08T09:00:00Z", "isActive": true, "tags": ["furniture", "office", "ergonomic"] },
  { "id": 4, "name": "Coffee Mug", "price": 299, "category": "Kitchen", "stock": 50, "description": "Ceramic coffee mug with heat-resistant handle.", "createdAt": "2025-07-01T08:45:00Z", "isActive": true, "tags": ["kitchen", "mug", "ceramic"] },
  { "id": 5, "name": "Yoga Mat", "price": 999, "category": "Sports", "stock": 18, "description": "Eco-friendly yoga mat with non-slip surface.", "createdAt": "2025-04-15T16:20:00Z", "isActive": false, "tags": ["fitness", "yoga", "mat"] },
  { "id": 6, "name": "Laptop Stand", "price": 1899, "category": "Electronics", "stock": 12, "description": "Adjustable laptop stand for better posture and cooling.", "createdAt": "2025-02-11T11:10:00Z", "isActive": true, "tags": ["laptop", "accessories", "stand"] },
  { "id": 7, "name": "Water Bottle", "price": 499, "category": "Sports", "stock": 40, "description": "Stainless steel water bottle with 1L capacity.", "createdAt": "2025-01-25T12:00:00Z", "isActive": true, "tags": ["sports", "bottle", "water"] },
  { "id": 8, "name": "Smartwatch", "price": 7999, "category": "Electronics", "stock": 8, "description": "Feature-rich smartwatch with health tracking and notifications.", "createdAt": "2025-06-01T09:45:00Z", "isActive": false, "tags": ["electronics", "watch", "smart"] },
  { "id": 9, "name": "Gaming Keyboard", "price": 3499, "category": "Electronics", "stock": 15, "description": "Mechanical keyboard with RGB lighting and customizable keys.", "createdAt": "2025-02-18T13:25:00Z", "isActive": true, "tags": ["gaming", "keyboard", "rgb"] },
  { "id": 10, "name": "Desk Lamp", "price": 1299, "category": "Furniture", "stock": 30, "description": "LED desk lamp with adjustable brightness and angle.", "createdAt": "2025-03-25T15:40:00Z", "isActive": true, "tags": ["lamp", "light", "desk"] },
  { "id": 11, "name": "Running Shoes", "price": 2999, "category": "Sports", "stock": 22, "description": "Lightweight running shoes with breathable mesh.", "createdAt": "2025-04-02T09:10:00Z", "isActive": true, "tags": ["shoes", "sports", "running"] },
  { "id": 12, "name": "Smart TV", "price": 34999, "category": "Electronics", "stock": 6, "description": "4K Ultra HD Smart TV with built-in streaming apps.", "createdAt": "2025-05-10T14:55:00Z", "isActive": true, "tags": ["tv", "electronics", "smart"] },
  { "id": 13, "name": "Blender", "price": 2499, "category": "Kitchen", "stock": 15, "description": "High-speed blender for smoothies and shakes.", "createdAt": "2025-02-28T08:30:00Z", "isActive": true, "tags": ["blender", "kitchen", "appliances"] },
  { "id": 14, "name": "Bookshelf", "price": 5999, "category": "Furniture", "stock": 7, "description": "Wooden bookshelf with 5 tiers.", "createdAt": "2025-03-14T11:05:00Z", "isActive": true, "tags": ["furniture", "bookshelf", "wooden"] },
  { "id": 15, "name": "Backpack", "price": 1499, "category": "Fashion", "stock": 20, "description": "Durable backpack with multiple compartments.", "createdAt": "2025-04-28T13:15:00Z", "isActive": true, "tags": ["bag", "fashion", "backpack"] },
  { "id": 16, "name": "Wrist Watch", "price": 4999, "category": "Fashion", "stock": 12, "description": "Classic analog wristwatch with leather strap.", "createdAt": "2025-01-19T09:45:00Z", "isActive": false, "tags": ["watch", "fashion", "accessory"] },
  { "id": 17, "name": "Microwave Oven", "price": 8999, "category": "Kitchen", "stock": 8, "description": "Compact microwave oven with quick heat function.", "createdAt": "2025-06-21T16:00:00Z", "isActive": true, "tags": ["kitchen", "appliance", "microwave"] },
  { "id": 18, "name": "Wireless Earbuds", "price": 1999, "category": "Electronics", "stock": 35, "description": "Compact wireless earbuds with noise isolation.", "createdAt": "2025-05-05T10:10:00Z", "isActive": true, "tags": ["audio", "earbuds", "wireless"] },
  { "id": 19, "name": "Tablet", "price": 15999, "category": "Electronics", "stock": 9, "description": "Lightweight tablet with 10-inch display.", "createdAt": "2025-04-09T11:55:00Z", "isActive": true, "tags": ["tablet", "electronics", "portable"] },
  { "id": 20, "name": "Portable Charger", "price": 1299, "category": "Electronics", "stock": 25, "description": "10000mAh portable charger with fast charging support.", "createdAt": "2025-03-12T13:40:00Z", "isActive": true, "tags": ["charger", "battery", "portable"] },
  { "id": 21, "name": "Camera Tripod", "price": 1799, "category": "Electronics", "stock": 14, "description": "Lightweight tripod for DSLR and smartphones.", "createdAt": "2025-02-05T15:15:00Z", "isActive": false, "tags": ["tripod", "camera", "stand"] },
  { "id": 22, "name": "Sofa", "price": 24999, "category": "Furniture", "stock": 3, "description": "Comfortable 3-seater sofa with soft cushions.", "createdAt": "2025-01-30T17:25:00Z", "isActive": true, "tags": ["furniture", "sofa", "home"] },
  { "id": 23, "name": "Electric Kettle", "price": 1599, "category": "Kitchen", "stock": 22, "description": "Stainless steel electric kettle with auto shut-off.", "createdAt": "2025-04-03T08:40:00Z", "isActive": true, "tags": ["kitchen", "appliance", "kettle"] },
  { "id": 24, "name": "T-Shirt", "price": 699, "category": "Fashion", "stock": 50, "description": "Cotton T-shirt with round neck.", "createdAt": "2025-06-17T09:30:00Z", "isActive": true, "tags": ["clothing", "fashion", "tshirt"] },
  { "id": 25, "name": "Jeans", "price": 1999, "category": "Fashion", "stock": 18, "description": "Slim-fit denim jeans.", "createdAt": "2025-02-14T10:20:00Z", "isActive": false, "tags": ["clothing", "fashion", "jeans"] },
  { "id": 26, "name": "Refrigerator", "price": 29999, "category": "Kitchen", "stock": 4, "description": "Double-door refrigerator with frost-free technology.", "createdAt": "2025-03-27T14:00:00Z", "isActive": true, "tags": ["appliance", "kitchen", "fridge"] },
  { "id": 27, "name": "Rice Cooker", "price": 2499, "category": "Kitchen", "stock": 10, "description": "Electric rice cooker with keep-warm function.", "createdAt": "2025-01-12T09:50:00Z", "isActive": true, "tags": ["kitchen", "appliance", "cooker"] },
  { "id": 28, "name": "Sunglasses", "price": 1499, "category": "Fashion", "stock": 15, "description": "Polarized sunglasses for UV protection.", "createdAt": "2025-04-07T12:35:00Z", "isActive": true, "tags": ["fashion", "accessory", "sunglasses"] },
  { "id": 29, "name": "Bean Bag", "price": 2999, "category": "Furniture", "stock": 6, "description": "Large bean bag for comfortable seating.", "createdAt": "2025-05-08T13:15:00Z", "isActive": true, "tags": ["furniture", "beanbag", "home"] },
  { "id": 30, "name": "Sneakers", "price": 2499, "category": "Fashion", "stock": 20, "description": "Casual sneakers with cushioned sole.", "createdAt": "2025-03-05T15:55:00Z", "isActive": true, "tags": ["shoes", "fashion", "sneakers"] },
  { "id": 31, "name": "Pressure Cooker", "price": 1999, "category": "Kitchen", "stock": 12, "description": "Aluminum pressure cooker for quick cooking.", "createdAt": "2025-02-09T08:25:00Z", "isActive": true, "tags": ["kitchen", "appliance", "pressurecooker"] },
  { "id": 32, "name": "Wireless Speaker", "price": 2999, "category": "Electronics", "stock": 18, "description": "Portable Bluetooth speaker with deep bass.", "createdAt": "2025-06-04T10:40:00Z", "isActive": true, "tags": ["audio", "wireless", "speaker"] },
  { "id": 33, "name": "Bedding Set", "price": 3499, "category": "Home", "stock": 7, "description": "King-size bedding set with pillow covers.", "createdAt": "2025-05-02T09:15:00Z", "isActive": false, "tags": ["home", "bedding", "furniture"] },
  { "id": 34, "name": "Wall Clock", "price": 899, "category": "Home", "stock": 16, "description": "Minimalist wall clock with silent movement.", "createdAt": "2025-01-23T11:10:00Z", "isActive": true, "tags": ["home", "clock", "decor"] },
  { "id": 35, "name": "Handbag", "price": 2999, "category": "Fashion", "stock": 14, "description": "Leather handbag with adjustable strap.", "createdAt": "2025-02-16T13:35:00Z", "isActive": true, "tags": ["fashion", "bag", "handbag"] },
  { "id": 36, "name": "Electric Fan", "price": 1899, "category": "Home", "stock": 10, "description": "Table fan with adjustable speed settings.", "createdAt": "2025-03-22T12:00:00Z", "isActive": true, "tags": ["home", "fan", "appliance"] },
  { "id": 37, "name": "Curtains", "price": 1499, "category": "Home", "stock": 8, "description": "Set of blackout curtains for living room.", "createdAt": "2025-04-11T14:45:00Z", "isActive": true, "tags": ["home", "curtains", "decor"] },
  { "id": 38, "name": "Study Table", "price": 4499, "category": "Furniture", "stock": 5, "description": "Wooden study table with storage shelves.", "createdAt": "2025-06-08T16:25:00Z", "isActive": true, "tags": ["furniture", "table", "study"] },
  { "id": 39, "name": "Iron Box", "price": 999, "category": "Home", "stock": 20, "description": "Steam iron with adjustable temperature.", "createdAt": "2025-01-15T10:20:00Z", "isActive": true, "tags": ["home", "appliance", "iron"] },
  { "id": 40, "name": "Basketball", "price": 899, "category": "Sports", "stock": 25, "description": "Official size basketball for indoor and outdoor play.", "createdAt": "2025-02-21T09:55:00Z", "isActive": true, "tags": ["sports", "ball", "basketball"] }
];

const ProductManager = () => {
  const [products, setProducts] = useState(initialProducts);
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: '',
    stock: '',
    description: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Proper debounce implementation
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  const filteredProducts = useMemo(() => {
    return products.filter(product =>
      product.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
    );
  }, [products, debouncedSearchTerm]);

  // Reset to page 1 when search term changes
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchTerm]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.price || formData.price <= 0) errors.price = 'Valid price is required';
    if (!formData.category.trim()) errors.category = 'Category is required';
    if (formData.stock !== '' && formData.stock < 0) errors.stock = 'Stock cannot be negative';
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;

    if (editingProduct) {
      setProducts(products.map(p =>
        p.id === editingProduct.id
          ? { ...p, ...formData, price: Number(formData.price), stock: Number(formData.stock || 0) }
          : p
      ));
    } else {
      const newProduct = {
        id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock || 0),
        isActive: true,
        tags: [],
        createdAt: new Date().toISOString()
      };
      setProducts([...products, newProduct]);
    }

    closeModal();
  };

  const openModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        price: product.price,
        category: product.category,
        stock: product.stock,
        description: product.description || ''
      });
    } else {
      setEditingProduct(null);
      setFormData({ name: '', price: '', category: '', stock: '', description: '' });
    }
    setFormErrors({});
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingProduct(null);
    setFormData({ name: '', price: '', category: '', stock: '', description: '' });
    setFormErrors({});
  };

  return (
    <>
      <link
        href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/css/bootstrap.min.css"
        rel="stylesheet"
      />
      
      <div className="bg-light min-vh-100 d-flex flex-column">
        <div className="flex-grow-1 p-4">
          <div className="container-fluid">
            {/* Header */}
            <div className="card shadow-sm mb-4">
              <div className="card-body">
                <h1 className="display-5 fw-bold text-dark mb-4">Product Management</h1>
                
                <div className="row g-3 align-items-center">
                  {/* Search */}
                  <div className="col-md-6">
                    <div className="input-group">
                      <span className="input-group-text bg-white">
                        <Search size={20} />
                      </span>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Search products..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* View Toggle & Add Button */}
                  <div className="col-md-6 d-flex justify-content-md-end gap-2">
                    <div className="btn-group" role="group">
                      <button
                        type="button"
                        onClick={() => setViewMode('grid')}
                        className={`btn ${viewMode === 'grid' ? 'btn-primary' : 'btn-outline-primary'}`}
                      >
                        <Grid size={20} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setViewMode('list')}
                        className={`btn ${viewMode === 'list' ? 'btn-primary' : 'btn-outline-primary'}`}
                      >
                        <List size={20} />
                      </button>
                    </div>
                    
                    <button
                      onClick={() => openModal()}
                      className="btn btn-primary d-flex align-items-center gap-2"
                    >
                      <Plus size={20} />
                      Add Product
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Products Display */}
            {viewMode === 'grid' ? (
              <div className="row g-4">
                {paginatedProducts.map(product => (
                  <div key={product.id} className="col-sm-6 col-lg-4 col-xl-3">
                    <div className="card h-100 shadow-sm">
                      <div className="card-body">
                        <div className="d-flex justify-content-between align-items-start mb-3">
                          <span className={`badge ${product.isActive ? 'bg-success' : 'bg-secondary'}`}>
                            {product.isActive ? 'Active' : 'Inactive'}
                          </span>
                          <button
                            onClick={() => openModal(product)}
                            className="btn btn-sm btn-link text-primary p-0"
                          >
                            <Edit2 size={16} />
                          </button>
                        </div>
                        
                        <h5 className="card-title fw-bold">{product.name}</h5>
                        <p className="card-text text-muted small" style={{
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical'
                        }}>
                          {product.description}
                        </p>
                        
                        <div className="mt-3">
                          <div className="d-flex justify-content-between small mb-1">
                            <span className="text-muted">Price:</span>
                            <span className="fw-semibold">₹{product.price}</span>
                          </div>
                          <div className="d-flex justify-content-between small mb-1">
                            <span className="text-muted">Stock:</span>
                            <span className="fw-semibold">{product.stock}</span>
                          </div>
                          <div className="d-flex justify-content-between small">
                            <span className="text-muted">Category:</span>
                            <span className="fw-semibold">{product.category}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="card shadow-sm">
                <div className="table-responsive">
                  <table className="table table-hover mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Category</th>
                        <th>Stock</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedProducts.map(product => (
                        <tr key={product.id}>
                          <td className="fw-semibold">{product.name}</td>
                          <td>₹{product.price}</td>
                          <td>{product.category}</td>
                          <td>{product.stock}</td>
                          <td>
                            <span className={`badge ${product.isActive ? 'bg-success' : 'bg-secondary'}`}>
                              {product.isActive ? 'Active' : 'Inactive'}
                            </span>
                          </td>
                          <td>
                            <button
                              onClick={() => openModal(product)}
                              className="btn btn-sm btn-link text-primary p-0"
                            >
                              <Edit2 size={16} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <nav className="mt-4">
                <ul className="pagination justify-content-center">
                  <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                    <button
                      className="page-link"
                      onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                    >
                      Previous
                    </button>
                  </li>
                  {(() => {
                    const maxVisiblePages = 3;
                    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
                    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
                    
                    if (endPage - startPage < maxVisiblePages - 1) {
                      startPage = Math.max(1, endPage - maxVisiblePages + 1);
                    }
                    
                    const pages = [];
                    for (let i = startPage; i <= endPage; i++) {
                      pages.push(
                        <li key={i} className={`page-item ${currentPage === i ? 'active' : ''}`}>
                          <button
                            className="page-link"
                            onClick={() => setCurrentPage(i)}
                          >
                            {i}
                          </button>
                        </li>
                      );
                    }
                    return pages;
                  })()}
                  <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                    <button
                      className="page-link"
                      onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                    >
                      Next
                    </button>
                  </li>
                </ul>
              </nav>
            )}

            {/* Modal */}
            {showModal && (
              <>
                <div 
                  className="modal show d-block" 
                  tabIndex="-1"
                  style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
                >
                  <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
                    <div className="modal-content">
                      <div className="modal-header">
                        <h5 className="modal-title">
                          {editingProduct ? 'Edit Product' : 'Add New Product'}
                        </h5>
                        <button 
                          type="button" 
                          className="btn-close" 
                          onClick={closeModal}
                        ></button>
                      </div>
                      
                      <div className="modal-body">
                        <div className="mb-3">
                          <label className="form-label">
                            Name <span className="text-danger">*</span>
                          </label>
                          <input
                            type="text"
                            className={`form-control ${formErrors.name ? 'is-invalid' : ''}`}
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          />
                          {formErrors.name && (
                            <div className="invalid-feedback">{formErrors.name}</div>
                          )}
                        </div>

                        <div className="mb-3">
                          <label className="form-label">
                            Price <span className="text-danger">*</span>
                          </label>
                          <input
                            type="number"
                            className={`form-control ${formErrors.price ? 'is-invalid' : ''}`}
                            value={formData.price}
                            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                          />
                          {formErrors.price && (
                            <div className="invalid-feedback">{formErrors.price}</div>
                          )}
                        </div>

                        <div className="mb-3">
                          <label className="form-label">
                            Category <span className="text-danger">*</span>
                          </label>
                          <input
                            type="text"
                            className={`form-control ${formErrors.category ? 'is-invalid' : ''}`}
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                          />
                          {formErrors.category && (
                            <div className="invalid-feedback">{formErrors.category}</div>
                          )}
                        </div>

                        <div className="mb-3">
                          <label className="form-label">Stock</label>
                          <input
                            type="number"
                            className={`form-control ${formErrors.stock ? 'is-invalid' : ''}`}
                            value={formData.stock}
                            onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                          />
                          {formErrors.stock && (
                            <div className="invalid-feedback">{formErrors.stock}</div>
                          )}
                        </div>

                        <div className="mb-3">
                          <label className="form-label">Description</label>
                          <textarea
                            className="form-control"
                            rows="3"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                          />
                        </div>
                      </div>

                      <div className="modal-footer">
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={closeModal}
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          className="btn btn-primary"
                          onClick={handleSubmit}
                        >
                          {editingProduct ? 'Update' : 'Add'} Product
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-dark text-white py-4">
          <div className="container-fluid px-4">
            <div className="row">
              <div className="col-12 col-md-6">
                <h5 className="fw-bold mb-3">CONTACT</h5>
                <div className="d-flex flex-column gap-2">
                  <div className="d-flex align-items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                    <span>Nellore, India</span>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="16" x="2" y="4" rx="2"/>
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                    </svg>
                    <span>Manoj.kilari@zohomail.in</span>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="14" height="20" x="5" y="2" rx="2" ry="2"/>
                      <path d="M12 18h.01"/>
                    </svg>
                    <span>+91 9502360627</span>
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-6 mt-4 mt-md-0">
                <h5 className="fw-bold mb-3">About</h5>
                <p className="text-white-50">Product Management System - Efficiently manage your inventory, track stock levels, and monitor product performance with our comprehensive dashboard.</p>
              </div>
            </div>
            <hr className="my-4 bg-white opacity-25" />
            <div className="text-center">
              <p className="mb-0 text-white-50">© 2025 Product Management. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default ProductManager;