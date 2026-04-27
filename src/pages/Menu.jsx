import React from 'react';
import { Link } from 'react-router-dom';

const Menu = () => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      backgroundColor: '#f8fafc',
      fontFamily: '"Inter", sans-serif',
      paddingTop: '80px'
    }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '3rem', color: '#0f172a', fontWeight: '800' }}>Ochib ko'rish uchun tanlang:</h1>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(5, 1fr)',
        gap: '1.5rem',
        maxWidth: '1000px',
        width: '90%'
      }}>
        {[
          { label: '1-chi', path: '/stitch', sub: 'Stitch Landing' },
          { label: '2-chi', path: '/luxemart', sub: 'LuxeMart Home' },
          { label: '3-chi', path: '/modern', sub: 'Marketplace' },
          { label: '4-chi', path: '/cart', sub: 'Shopping Cart' },
          { label: '5-chi', path: '/checkout', sub: 'Checkout' },
          { label: '6-chi', path: '/profile', sub: 'User Profile' },
          { label: '7-chi', path: '/rewards', sub: 'Rewards' },
          { label: '8-chi', path: '/orders', sub: 'Order History' },
          { label: '9-chi', path: '/wishlist', sub: 'Wishlist' },
          { label: '10-chi', path: '/search', sub: 'Categories' }
        ].map((item, index) => (
          <Link
            key={index}
            to={item.path}
            style={{
              padding: '1.5rem',
              backgroundColor: 'white',
              color: '#0f172a',
              borderRadius: '16px',
              textDecoration: 'none',
              textAlign: 'center',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)',
              border: '1px solid #e2e8f0',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem'
            }}
            onMouseOver={e => {
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)';
              e.currentTarget.style.borderColor = '#6366f1';
            }}
            onMouseOut={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)';
              e.currentTarget.style.borderColor = '#e2e8f0';
            }}
          >
            <span style={{
              fontSize: '1.5rem',
              fontWeight: '900',
              color: '#6366f1'
            }}>{item.label}</span>
            <span style={{
              fontSize: '0.8rem',
              color: '#64748b',
              fontWeight: '500'
            }}>{item.sub}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Menu;
