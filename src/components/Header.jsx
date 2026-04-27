import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

const IconRocket = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path></svg>
);

const IconSearch = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
);

const IconCart = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
);

const Header = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { likedProducts, cartCount, user, allProducts, moveAllToCart } = useShop();
    const [showWishlist, setShowWishlist] = React.useState(false);

    const likedItems = allProducts.filter(p => likedProducts.includes(p.id));

    const handleMoveAll = () => {
        moveAllToCart();
        setShowWishlist(false);
        navigate('/cart');
    };

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="modern-navbar">
            <div className="modern-nav-left">
                <div onClick={() => navigate('/')} className="modern-logo" style={{ cursor: 'pointer' }}>
                    <span className="logo-icon"><IconRocket /></span>
                    <span>Nexus Marketplace</span>
                </div>
                <div className="modern-links">
                    <span onClick={() => navigate('/')} className={`modern-nav-link ${isActive('/') ? 'active' : ''}`} style={{ cursor: 'pointer' }}>Home</span>
                    <span onClick={() => navigate('/modern')} className={`modern-nav-link ${isActive('/modern') ? 'active' : ''}`} style={{ cursor: 'pointer' }}>Shop</span>
                    <span onClick={() => navigate('/search')} className={`modern-nav-link ${isActive('/search') ? 'active' : ''}`} style={{ cursor: 'pointer' }}>Categories</span>
                    <span onClick={() => navigate('/luxemart')} className={`modern-nav-link ${isActive('/luxemart') ? 'active' : ''}`} style={{ cursor: 'pointer' }}>Deals</span>
                    <span onClick={() => navigate('/empty')} className={`modern-nav-link ${isActive('/empty') ? 'active' : ''}`} style={{ cursor: 'pointer' }}>About</span>
                </div>
            </div>

            <div className="modern-search-container">
                <span className="modern-search-icon"><IconSearch /></span>
                <input
                    type="text"
                    className="modern-search-input"
                    placeholder="Search for products..."
                    onFocus={() => navigate('/search')}
                />
            </div>

            <div className="modern-nav-actions">
                <div
                    className="modern-action-btn-wrapper"
                    onMouseEnter={() => setShowWishlist(true)}
                    onMouseLeave={() => setShowWishlist(false)}
                    style={{ position: 'relative' }}
                >
                    <button className="modern-action-btn" onClick={() => navigate('/wishlist')}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill={likedProducts.length > 0 ? "#ef4444" : "none"} stroke={likedProducts.length > 0 ? "#ef4444" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                        {likedProducts.length > 0 && <span className="modern-cart-badge" style={{ background: '#ef4444' }}>{likedProducts.length}</span>}
                    </button>

                    {showWishlist && (
                        <div className="modern-wishlist-dropdown">
                            <div className="wishlist-dropdown-header">
                                <span>Wishlist ({likedProducts.length})</span>
                                <span className="view-all-link" onClick={() => navigate('/wishlist')}>View All</span>
                            </div>
                            <div className="wishlist-dropdown-items">
                                {likedItems.length > 0 ? (
                                    likedItems.slice(0, 3).map(item => (
                                        <div key={item.id} className="wishlist-dropdown-item">
                                            <img src={item.img || item.image} alt={item.title} />
                                            <div className="dropdown-item-info">
                                                <div className="dropdown-item-title">{item.title}</div>
                                                <div className="dropdown-item-price">{item.price}</div>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="wishlist-dropdown-empty">
                                        Your wishlist is empty
                                    </div>
                                )}
                                {likedItems.length > 3 && (
                                    <div className="wishlist-more-count">
                                        + {likedItems.length - 3} more items
                                    </div>
                                )}
                            </div>
                            {likedItems.length > 0 && (
                                <div className="wishlist-dropdown-footer">
                                    <button className="btn-move-all-dropdown" onClick={handleMoveAll}>
                                        Move All to Cart
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
                <button className="modern-action-btn" onClick={() => navigate('/cart')}>
                    <IconCart />
                    <span className="modern-cart-badge">{cartCount}</span>
                </button>
                <div className="modern-user-avatar" onClick={() => navigate('/profile')} style={{ cursor: 'pointer' }}>
                    <img src={user.avatar} alt="User" />
                </div>
            </div>
        </nav>
    );
};

export default Header;
