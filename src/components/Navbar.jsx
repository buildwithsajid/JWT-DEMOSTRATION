import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Navbar = () => {
    const { user, role, token, logout } = useAuth();
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const toggleDarkMode = () => {
        document.documentElement.classList.toggle('dark');
    };

    return (
        <nav className="glass-panel sticky top-0 z-50 rounded-b-xl mb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-600 dark:from-blue-400 dark:to-purple-500">
                            RoleShield
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            <button onClick={toggleDarkMode} className="text-gray-600 dark:text-gray-300 hover:text-blue-500 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                🌓 Theme
                            </button>

                            {token ? (
                                <>
                                    <Link to="/" className="text-gray-800 dark:text-gray-200 hover:text-blue-500 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                        Dashboard
                                    </Link>
                                    {role === 'admin' && (
                                        <Link to="/admin" className="text-gray-800 dark:text-gray-200 hover:text-blue-500 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                            Admin Panel
                                        </Link>
                                    )}
                                    <span className="text-gray-500 text-sm italic px-3 border-l border-gray-300 dark:border-gray-700 ml-2">
                                        {user?.email}
                                    </span>
                                    <button onClick={handleLogout} className="ml-4 glass-button !w-auto text-sm px-4 py-1.5 flex items-center gap-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                        </svg>
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link to="/login" className="text-gray-800 dark:text-gray-200 hover:text-blue-500 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                        Login
                                    </Link>
                                    <Link to="/register" className="glass-button !w-auto text-sm px-4 py-1.5 ml-2">
                                        Register
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-500 hover:text-gray-900 dark:hover:text-white dark:text-gray-400 focus:outline-none"
                        >
                            <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                                {isOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden glass-panel border-t-0 rounded-t-none border-x-0 absolute w-full left-0 mt-1">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center max-w-sm mx-auto">
                        <button onClick={toggleDarkMode} className="text-gray-600 dark:text-gray-300 hover:text-blue-500 block px-3 py-2 rounded-md text-base font-medium">
                            Toggle Theme
                        </button>
                        {token ? (
                            <>
                                <Link to="/" onClick={() => setIsOpen(false)} className="text-gray-800 dark:text-gray-200 hover:text-blue-500 block px-3 py-2 rounded-md text-base font-medium">
                                    Dashboard
                                </Link>
                                {role === 'admin' && (
                                    <Link to="/admin" onClick={() => setIsOpen(false)} className="text-gray-800 dark:text-gray-200 hover:text-blue-500 block px-3 py-2 rounded-md text-base font-medium">
                                        Admin Panel
                                    </Link>
                                )}
                                <div className="border-t border-gray-300 dark:border-gray-700 w-full pt-4 mt-2 px-3">
                                    <div className="text-sm font-medium leading-none text-gray-500 dark:text-gray-400 mb-3 text-center">{user?.email}</div>
                                    <button onClick={() => { handleLogout(); setIsOpen(false); }} className="glass-button w-full flex justify-center py-2">
                                        Logout
                                    </button>
                                </div>
                            </>
                        ) : (
                            <>
                                <Link to="/login" onClick={() => setIsOpen(false)} className="text-gray-800 dark:text-gray-200 hover:text-blue-500 block px-3 py-2 rounded-md text-base font-medium">
                                    Login
                                </Link>
                                <Link to="/register" onClick={() => setIsOpen(false)} className="text-blue-500 hover:text-blue-600 font-bold block px-3 py-2 rounded-md text-base">
                                    Register
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
