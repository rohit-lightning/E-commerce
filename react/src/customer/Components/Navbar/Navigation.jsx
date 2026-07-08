import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Bars3Icon,
  MagnifyingGlassIcon,
  ShoppingBagIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { navigation } from "../../../config/navigationMenu";
import AuthModal from "../Auth/AuthModal";
import { useDispatch, useSelector } from "react-redux";
import { getUser, logout } from "../../../Redux/Auth/Action";
import { getCart } from "../../../Redux/Customers/Cart/Action";

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [openCategory, setOpenCategory] = useState(null);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [openAuthModal, setOpenAuthModal] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { auth, cart } = useSelector((store) => store);
  const jwt = localStorage.getItem("jwt");
  const location = useLocation();
  const userMenuRef = useRef(null);
  const closeTimer = useRef(null);

  useEffect(() => {
    if (jwt) {
      dispatch(getUser(jwt));
      dispatch(getCart(jwt));
    }
  }, [jwt]);

  useEffect(() => {
    if (location.pathname === "/login" || location.pathname === "/register") {
      navigate(-1);
    }
  }, [auth.user]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const openFlyout = (name) => {
    clearTimeout(closeTimer.current);
    setOpenCategory(name);
  };

  const closeFlyout = () => {
    closeTimer.current = setTimeout(() => setOpenCategory(null), 80);
  };

  const handleCategoryClick = (category, section, item) => {
    navigate(`/${category.id}/${section.id}/${item.id}`);
    setOpenCategory(null);
    setMobileOpen(false);
  };

  const handleLogout = () => {
    setUserMenuOpen(false);
    setOpenAuthModal(false);
    dispatch(logout());
  };

  const handleMyOrderClick = () => {
    setUserMenuOpen(false);
    auth.user?.role === "ROLE_ADMIN"
      ? navigate("/admin")
      : navigate("/account/order");
  };

  const { categories } = navigation;

  return (
    <div className="bg-white pb-10">
      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-25 z-40 lg:hidden transition-opacity duration-300 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileOpen(false)}
      />

      {/* Mobile drawer */}
      <div
        className={`fixed inset-y-0 left-0 z-50 flex w-full max-w-xs flex-col overflow-y-auto bg-white pb-12 shadow-xl transform transition-transform duration-300 ease-in-out lg:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Close button */}
        <div className="flex px-4 pb-2 pt-5">
          <button
            className="-m-2 inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:text-gray-500"
            onClick={() => setMobileOpen(false)}
          >
            <span className="sr-only">Close menu</span>
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        {/* Category tabs */}
        <div className="mt-2">
          <div className="border-b border-gray-200">
            <div className="-mb-px flex space-x-8 px-4">
              {categories.map((category, idx) => (
                <button
                  key={category.name}
                  onClick={() => setActiveTab(idx)}
                  className={`flex-1 whitespace-nowrap border-b-2 px-1 py-4 text-base font-medium ${
                    activeTab === idx
                      ? "border-indigo-600 text-indigo-600"
                      : "border-transparent text-gray-900"
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {/* Tab panels */}
          {categories.map((category, idx) => (
            <div
              key={category.name}
              className={`space-y-10 px-4 pb-8 pt-10 ${
                activeTab === idx ? "block" : "hidden"
              }`}
            >
              {/* Featured images */}
              <div className="grid grid-cols-2 gap-x-4">
                {category.featured.map((item) => (
                  <div key={item.name} className="group relative text-sm">
                    <div className="aspect-square overflow-hidden rounded-lg bg-gray-100 group-hover:opacity-75">
                      <img
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        className="object-cover object-center w-full h-full"
                      />
                    </div>
                    <a
                      href={item.href}
                      className="mt-6 block font-medium text-gray-900"
                    >
                      <span className="absolute inset-0 z-10" aria-hidden="true" />
                      {item.name}
                    </a>
                    <p aria-hidden="true" className="mt-1">
                      Shop now
                    </p>
                  </div>
                ))}
              </div>

              {/* Sections */}
              {category.sections.map((section) => (
                <div key={section.name}>
                  <p
                    id={`${category.id}-${section.id}-heading-mobile`}
                    className="font-medium text-gray-900"
                  >
                    {section.name}
                  </p>
                  <ul
                    role="list"
                    aria-labelledby={`${category.id}-${section.id}-heading-mobile`}
                    className="mt-6 flex flex-col space-y-6"
                  >
                    {section.items.map((item) => (
                      <li key={item.name} className="flow-root">
                        <button
                          onClick={() =>
                            handleCategoryClick(category, section, item)
                          }
                          className="-m-2 block p-2 text-gray-500 hover:text-gray-800"
                        >
                          {item.name}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Mobile sign-in */}
        {!auth.user && (
          <div className="space-y-6 border-t border-gray-200 px-4 py-6">
            <div className="flow-root">
              <button
                onClick={() => {
                  setMobileOpen(false);
                  setOpenAuthModal(true);
                }}
                className="-m-2 block p-2 font-medium text-gray-900"
              >
                Sign in
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Header */}
      <header className="relative bg-white">
        {/* Promo banner */}
        <p className="flex h-10 items-center justify-center bg-indigo-600 px-4 text-sm font-medium text-white sm:px-6 lg:px-8">
          Get free delivery on orders over $100
        </p>

        <nav aria-label="Top" className="mx-auto">
          <div className="border-b border-gray-200">
            <div className="flex h-16 items-center px-11">
              {/* Mobile hamburger */}
              <button
                className="rounded-md bg-white p-2 text-gray-400 lg:hidden"
                onClick={() => setMobileOpen(true)}
              >
                <span className="sr-only">Open menu</span>
                <Bars3Icon className="h-6 w-6" />
              </button>

              {/* Logo */}
              <div className="ml-4 flex lg:ml-0">
                <Link to="/">
                  <span className="sr-only">Zosh Store</span>
                  <img
                    src="https://res.cloudinary.com/ddkso1wxi/image/upload/v1675919455/Logo/Copy_of_Zosh_Academy_nblljp.png"
                    alt="Shopwithzosh"
                    className="h-8 w-8 mr-2"
                  />
                </Link>
              </div>

              {/* Desktop category flyout buttons */}
              <div className="hidden lg:ml-8 lg:flex lg:self-stretch z-10">
                <div className="flex h-full space-x-8">
                  {categories.map((category) => (
                    <div
                      key={category.name}
                      className="flex"
                      onMouseEnter={() => openFlyout(category.name)}
                      onMouseLeave={closeFlyout}
                    >
                      <button
                        className={`relative z-10 -mb-px flex items-center border-b-2 pt-px text-sm font-medium transition-colors duration-200 ease-out ${
                          openCategory === category.name
                            ? "border-indigo-600 text-indigo-600"
                            : "border-transparent text-gray-700 hover:text-gray-800"
                        }`}
                      >
                        {category.name}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right side: auth + search + cart */}
              <div className="ml-auto flex items-center">
                <div className="hidden lg:flex lg:items-center lg:justify-end lg:space-x-6">
                  {auth.user ? (
                    <div className="relative" ref={userMenuRef}>
                      <button
                        onClick={() => setUserMenuOpen((prev) => !prev)}
                        className="h-9 w-9 rounded-full bg-purple-700 text-white font-medium text-sm flex items-center justify-center cursor-pointer select-none"
                      >
                        {auth.user?.firstName[0].toUpperCase()}
                      </button>
                      {userMenuOpen && (
                        <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50">
                          <div className="py-1">
                            <button
                              onClick={handleMyOrderClick}
                              className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                              {auth.user?.role === "ROLE_ADMIN"
                                ? "Admin Dashboard"
                                : "My Orders"}
                            </button>
                            <button
                              onClick={handleLogout}
                              className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                              Logout
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <button
                      onClick={() => setOpenAuthModal(true)}
                      className="text-sm font-medium text-gray-700 hover:text-gray-800"
                    >
                      Sign in
                    </button>
                  )}
                </div>

                {/* Search */}
                <div className="flex items-center lg:ml-6">
                  <button
                    onClick={() => navigate("/products/search")}
                    className="p-2 text-gray-400 hover:text-gray-500"
                  >
                    <span className="sr-only">Search</span>
                    <MagnifyingGlassIcon className="h-6 w-6" />
                  </button>
                </div>

                {/* Cart */}
                <div className="ml-4 flow-root lg:ml-6">
                  <button
                    onClick={() => navigate("/cart")}
                    className="group -m-2 flex items-center p-2"
                  >
                    <ShoppingBagIcon className="h-6 w-6 flex-shrink-0 text-gray-400 group-hover:text-gray-500" />
                    <span className="ml-2 text-sm font-medium text-gray-700 group-hover:text-gray-800">
                      {cart.cart?.totalItem}
                    </span>
                    <span className="sr-only">items in cart, view bag</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </nav>

        {/* Desktop flyout panel */}
        {openCategory && (
          <div
            className="absolute inset-x-0 top-full z-10 text-sm text-gray-500"
            onMouseEnter={() => openFlyout(openCategory)}
            onMouseLeave={closeFlyout}
          >
            <div
              className="absolute inset-0 top-1/2 bg-white shadow"
              aria-hidden="true"
            />
            {categories.map(
              (category) =>
                category.name === openCategory && (
                  <div key={category.name} className="relative bg-white">
                    <div className="mx-auto max-w-7xl px-8">
                      <div className="grid grid-cols-2 gap-x-8 gap-y-10 py-16">
                        {/* Featured images */}
                        <div className="col-start-2 grid grid-cols-2 gap-x-8">
                          {category.featured.map((item) => (
                            <div
                              key={item.name}
                              className="group relative text-base sm:text-sm"
                            >
                              <div className="aspect-square overflow-hidden rounded-lg bg-gray-100 group-hover:opacity-75">
                                <img
                                  src={item.imageSrc}
                                  alt={item.imageAlt}
                                  className="object-cover object-center w-full h-full"
                                />
                              </div>
                              <a
                                href={item.href}
                                className="mt-6 block font-medium text-gray-900"
                              >
                                <span
                                  className="absolute inset-0 z-10"
                                  aria-hidden="true"
                                />
                                {item.name}
                              </a>
                              <p aria-hidden="true" className="mt-1">
                                Shop now
                              </p>
                            </div>
                          ))}
                        </div>

                        {/* Sections */}
                        <div className="row-start-1 grid grid-cols-3 gap-x-8 gap-y-10 text-sm">
                          {category.sections.map((section) => (
                            <div key={section.name}>
                              <p
                                id={`${section.name}-heading`}
                                className="font-medium text-gray-900"
                              >
                                {section.name}
                              </p>
                              <ul
                                role="list"
                                aria-labelledby={`${section.name}-heading`}
                                className="mt-6 space-y-6 sm:mt-4 sm:space-y-4"
                              >
                                {section.items.map((item) => (
                                  <li key={item.name} className="flex">
                                    <button
                                      onClick={() =>
                                        handleCategoryClick(
                                          category,
                                          section,
                                          item
                                        )
                                      }
                                      className="cursor-pointer hover:text-gray-800"
                                    >
                                      {item.name}
                                    </button>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )
            )}
          </div>
        )}
      </header>

      <AuthModal handleClose={() => setOpenAuthModal(false)} open={openAuthModal && !auth.user} />
    </div>
  );
}
