import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router';
import { useSearch } from '../../context/SearchContext';

// Actual data from your existing pages
const producersData = [
    { id: 1, names: "John Doe", email: "john@example.com", phoneNumber: "0788888888" },
    { id: 2, names: "Jane Smith", email: "jane@example.com", phoneNumber: "0788888881" },
];

const servicesData = [
    { id: 1, names: "Agency Website Service", price: 3900, serviceStatus: true },
    { id: 2, names: "Technology Service", price: 24900, serviceStatus: false },
    { id: 3, names: "Blog Writing Service", price: 12700, serviceStatus: true },
    { id: 4, names: "Social Media Service", price: 2800, serviceStatus: false },
    { id: 5, names: "Website Service", price: 4500, serviceStatus: true },
];

const paymentsData = [
    { id: 1, clientName: "Alice Wonderland", clientPhoneNumber: "0780000001", amount: 4500, paymentStatus: "COMPLETED", paymentDate: "2024-05-10" },
    { id: 2, clientName: "Bob Builder", clientPhoneNumber: "0780000002", amount: 4500, paymentStatus: "PENDING", paymentDate: "2024-05-12" },
];

const usersData = [
    { id: 1, names: "Admin User", email: "admin@spay.com", role: "Admin" },
    { id: 2, names: "Manager User", email: "manager@spay.com", role: "Manager" },
];

// Transform data into searchable format (NO LOCATIONS)
const searchableData = [
    // Producers
    ...producersData.map(p => ({
        id: p.id,
        type: 'Producer',
        title: p.names,
        subtitle: p.email,
        path: '/producer'
    })),

    // Services
    ...servicesData.map(s => ({
        id: s.id,
        type: 'Service',
        title: s.names,
        subtitle: `${s.price} RWF - ${s.serviceStatus ? 'Active' : 'Inactive'}`,
        path: '/services'
    })),

    // Payments
    ...paymentsData.map(p => ({
        id: p.id,
        type: 'Payment',
        title: `Payment #${p.id.toString().padStart(4, '0')}`,
        subtitle: `${p.clientName} - ${p.amount} RWF - ${p.paymentStatus}`,
        path: '/payment'
    })),

    // Users
    ...usersData.map(u => ({
        id: u.id,
        type: 'User',
        title: u.names,
        subtitle: `${u.email} - ${u.role}`,
        path: '/users'
    })),

    // Pages
    { type: 'Page', title: 'Dashboard', subtitle: 'Home page', path: '/' },
    { type: 'Page', title: 'Reports', subtitle: 'View reports and analytics', path: '/report' },
    { type: 'Page', title: 'Profile', subtitle: 'User profile settings', path: '/profile' },
];

export default function GlobalSearchModal() {
    const { isSearchOpen, closeSearch } = useSearch();
    const [query, setQuery] = useState('');
    const [results, setResults] = useState(searchableData);
    const [selectedIndex, setSelectedIndex] = useState(0);
    const navigate = useNavigate();
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isSearchOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isSearchOpen]);

    useEffect(() => {
        if (!query.trim()) {
            setResults(searchableData);
            setSelectedIndex(0);
            return;
        }

        const filtered = searchableData.filter(item => {
            const searchText = `${item.title} ${item.subtitle} ${item.type}`.toLowerCase();
            return searchText.includes(query.toLowerCase());
        });

        setResults(filtered);
        setSelectedIndex(0);
    }, [query]);

    const handleSelect = (path: string) => {
        navigate(path);
        closeSearch();
        setQuery('');
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSelectedIndex(prev => (prev + 1) % results.length);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSelectedIndex(prev => (prev - 1 + results.length) % results.length);
        } else if (e.key === 'Enter' && results[selectedIndex]) {
            e.preventDefault();
            handleSelect(results[selectedIndex].path);
        } else if (e.key === 'Escape') {
            closeSearch();
            setQuery('');
        }
    };

    if (!isSearchOpen) return null;

    return (
        <div className="fixed inset-0 z-[9999] bg-black/50 backdrop-blur-sm" onClick={closeSearch}>
            <div className="flex items-start justify-center min-h-screen pt-20 px-4">
                <div
                    className="w-full max-w-2xl bg-white dark:bg-gray-900 rounded-xl shadow-2xl overflow-hidden"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Search Input */}
                    <div className="flex items-center gap-3 px-4 py-4 border-b border-gray-200 dark:border-gray-800">
                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <input
                            ref={inputRef}
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Search for producers, services, payments..."
                            className="flex-1 bg-transparent border-none outline-none text-gray-900 dark:text-white placeholder-gray-400 text-base"
                        />
                        <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-gray-500 bg-gray-100 border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400">
                            ESC
                        </kbd>
                    </div>

                    {/* Results */}
                    <div className="max-h-[400px] overflow-y-auto">
                        {results.length === 0 ? (
                            <div className="px-4 py-8 text-center text-gray-500 dark:text-gray-400">
                                <p>No results found for "{query}"</p>
                            </div>
                        ) : (
                            <div className="py-2">
                                {results.map((item, index) => (
                                    <button
                                        key={`${item.type}-${item.id || index}`}
                                        onClick={() => handleSelect(item.path)}
                                        className={`w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors ${index === selectedIndex ? 'bg-blue-50 dark:bg-blue-900/20' : ''
                                            }`}
                                    >
                                        <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-xs font-semibold ${item.type === 'Producer' ? 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400' :
                                                item.type === 'Service' ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400' :
                                                    item.type === 'Payment' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' :
                                                        item.type === 'User' ? 'bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400' :
                                                            'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                                            }`}>
                                            {item.type[0]}
                                        </div>
                                        <div className="flex-1 text-left">
                                            <div className="text-sm font-medium text-gray-900 dark:text-white">
                                                {item.title}
                                            </div>
                                            <div className="text-xs text-gray-500 dark:text-gray-400">
                                                {item.subtitle}
                                            </div>
                                        </div>
                                        <span className="text-xs text-gray-400 dark:text-gray-500">
                                            {item.type}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Footer */}
                    <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-800 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                        <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1">
                                <kbd className="px-1.5 py-0.5 bg-gray-100 border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700">↑</kbd>
                                <kbd className="px-1.5 py-0.5 bg-gray-100 border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700">↓</kbd>
                                to navigate
                            </span>
                            <span className="flex items-center gap-1">
                                <kbd className="px-1.5 py-0.5 bg-gray-100 border border-gray-200 rounded dark:bg-gray-800 dark:border-gray-700">↵</kbd>
                                to select
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
