import { IonHeader, IonToolbar, IonImg, IonText, IonButton } from "@ionic/react";
import { useState, useRef } from "react";
import { useHistory } from "react-router-dom";
import { Search, ShoppingCart, Menu, X, User } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import CartPopover, { CartItem } from "../carrito/CartPopover.tsx";
import WishlistPopover from "../carrito/WishlistPopover.tsx";
import "./Header.css";

const Header: React.FC = () => {
  const history = useHistory();
  const cartRef = useRef<HTMLDivElement>(null);
  const wishlistRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [cartPopoverOpen, setCartPopoverOpen] = useState(false);
  const [wishlistPopoverOpen, setWishlistPopoverOpen] = useState(false);
  const { isAuthenticated, logout } = useAuth();
  
  // Sample cart items - In a real app, this would come from a context or state management
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: "1",
      name: "Doom (2016)",
      price: 19.99,
      image: "/assets/images/doom.png",
      quantity: 1,
    },
  ]);

  const filters = [
    { id: "all", label: "Todos" },
    { id: "games", label: "Juegos" },
    { id: "sales", label: "Ofertas" },
    { id: "news", label: "Noticias" },
  ];

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const closeSearch = () => {
    setSearchOpen(false);
    setSearchQuery("");
    setSelectedFilter("all");
  };

  // Cart handlers
  const handleQuantityChange = (itemId: string, newQuantity: number) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCartItems(cartItems.filter((item) => item.id !== itemId));
  };

  const handleCartClick = () => {
    setCartPopoverOpen(true);
  };

  const handleWishlistClick = () => {
    setWishlistPopoverOpen(true);
  };



  return (
    <>
      <IonHeader>
        {/* Toolbar principal */}
        <IonToolbar className="toolbar">
          <div className="header-container">

            {/* Logo */}
            <img src="/logo.png" alt="Logo" className="logo" />

            {/* Título */}
            <h1 onClick={() => history.push("/home")} className="title">
              CG
            </h1>

            {/* Navegación Desktop */}
            <ul className="nav-list">
              <li onClick={() => history.push("/home")}>Store</li>
              <li onClick={handleWishlistClick} style={{ cursor: "pointer" }}>Wishlist</li>
              <li onClick={() => history.push("/support")}>Support</li>
            </ul>

            {/* Acciones Desktop */}
            <div className="actions">
              <Search 
                className="icon" 
                onClick={() => setSearchOpen(!searchOpen)}
                style={{ cursor: "pointer" }}
              />
              <div className="cart-container" ref={cartRef}>
                <ShoppingCart 
                  onClick={handleCartClick} 
                  className="icon"
                  style={{ cursor: "pointer" }}
                />
              </div>
              {/* auth buttons or user icon */}
              {!isAuthenticated ? (
                <>
                  <button onClick={() => history.push("/login")} className="btn btn-outline">
                    Sign In
                  </button>
                  <button onClick={() => history.push("/register")} className="btn btn-primary">
                    Sign Up
                  </button>
                </>
              ) : (
                <User
                  className="icon user-icon"
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    logout();
                    history.push("/home");
                  }}
                />
              )}
            </div>

            {/* Botón hamburguesa Mobile */}
            <div className="hamburger" onClick={toggleMenu}>
              {menuOpen ? <X className="icon" /> : <Menu className="icon" />}
            </div>

          </div>
        </IonToolbar>

        {/* Barra de búsqueda expandida */}
        {searchOpen && (
          <div className="search-bar-expanded">
            <div className="search-content">
              <div className="search-input-wrapper">
                <Search className="search-input-icon" />
                <input
                  type="text"
                  placeholder="Busca juegos, ofertas..."
                  className="search-input-field"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
                <button 
                  className="close-search-btn"
                  onClick={closeSearch}
                >
                  <X size={20} />
                </button>
              </div>

              {/* Filtros */}
              <div className="filters-wrapper">
                {filters.map((filter) => (
                  <button
                    key={filter.id}
                    className={`filter-btn ${selectedFilter === filter.id ? "active" : ""}`}
                    onClick={() => setSelectedFilter(filter.id)}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Menú Drawer Mobile */}
        {menuOpen && (
          <div className="mobile-menu">
            <ul>
              <li onClick={() => { history.push("/home"); setMenuOpen(false); }}>Store</li>
              <li onClick={() => { setWishlistPopoverOpen(true); setMenuOpen(false); }}>Wishlist</li>
              <li onClick={() => { history.push("/support"); setMenuOpen(false); }}>Support</li>
            </ul>
            {!isAuthenticated && (
              <>
                <button
                  className="mobile-btn mobile-btn-outline"
                  onClick={() => { history.push("/login"); setMenuOpen(false); }}
                >
                  Sign In
                </button>
                <button
                  className="mobile-btn mobile-btn-primary"
                  onClick={() => { history.push("/register"); setMenuOpen(false); }}
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        )}
      </IonHeader>

      <CartPopover
        isOpen={cartPopoverOpen}
        onClose={() => setCartPopoverOpen(false)}
        cartItems={cartItems}
        onQuantityChange={handleQuantityChange}
        onRemoveItem={handleRemoveItem}
        triggerElement={cartRef}
      />
      <WishlistPopover
        isOpen={wishlistPopoverOpen}
        onClose={() => setWishlistPopoverOpen(false)}
        triggerElement={wishlistRef}
      />
    </>
  );
};

export default Header;