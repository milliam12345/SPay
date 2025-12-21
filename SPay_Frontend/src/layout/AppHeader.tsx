import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useSidebar } from "../context/SidebarContext";
import { ThemeToggleButton } from "../components/common/ThemeToggleButton";
import NotificationDropdown from "../components/header/NotificationDropdown";
import UserDropdown from "../components/header/UserDropdown";
import producerService from "../pages/ServicesImpl/producerService";  
import paymentService from "../pages/ServicesImpl/paymentService";
import userService from "../pages/ServicesImpl/userService";

const staticPages = [
  { type: 'Page', title: 'Dashboard', subtitle: 'Home page', path: '/' },
  { type: 'Page', title: 'Reports', subtitle: 'View reports and analytics', path: '/report' },
  { type: 'Page', title: 'Profile', subtitle: 'User profile settings', path: '/profile' },
];

const AppHeader: React.FC = () => {
  const [isApplicationMenuOpen, setApplicationMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [producersData, setProducersData] = useState<any[]>([]);
  const [servicesData, setServicesData] = useState<any[]>([]);
  const [paymentsData, setPaymentsData] = useState<any[]>([]);
  const [usersData, setUsersData] = useState<any[]>([]);
  const { isMobileOpen, toggleSidebar, toggleMobileSidebar } = useSidebar();
  const navigate = useNavigate();

  const handleToggle = () => {
    if (window.innerWidth >= 991) {
      toggleSidebar();
    } else {
      toggleMobileSidebar();
    }
  };

  const toggleApplicationMenu = () => {
    setApplicationMenuOpen(!isApplicationMenuOpen);
  };

  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [producersRes, paymentsRes, usersRes] = await Promise.all([
          producerService.getAllProducer(),
          paymentService.getAllPayments(),
          userService.getAllUsers(),
        ]);
        const producers = producersRes || [];
        const payments = paymentsRes.content || [];
        const users = usersRes.content || [];
        setProducersData(producers);
        // Flatten services from producers
        const allServices = producers.flatMap((p: any) => p.services || []);
        setServicesData(allServices);
        setPaymentsData(payments);
        setUsersData(users);
      } catch (err) {
        console.error("Failed to fetch search data:", err);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      setShowResults(false);
      return;
    }
    const allData = [
      ...producersData.map((p: any) => ({ id: p.id, type: 'Producer', title: p.names, subtitle: p.email, path: '/producer' })),
      ...servicesData.map((s: any) => ({ id: s.id, type: 'Service', title: s.names, subtitle: `${s.price} RWF - ${s.serviceStatus ? 'Active' : 'Inactive'}`, path: '/services' })),
      ...paymentsData.map((p: any) => ({ id: p.id, type: 'Payment', title: `Payment #${p.id.toString().padStart(4, '0')}`, subtitle: `${p.clientName} - ${p.amount} RWF - ${p.paymentStatus}`, path: '/payment' })),
      ...usersData.map((u: any) => ({ id: u.id, type: 'User', title: u.names, subtitle: `${u.email} - ${u.role}`, path: '/users' })),
      ...staticPages,
    ];
    const filtered = allData.filter(item => {
      const searchText = `${item.title} ${item.subtitle} ${item.type}`.toLowerCase();
      return searchText.includes(searchQuery.toLowerCase());
    });
    setSearchResults(filtered.slice(0, 8));
    setShowResults(true);
  }, [searchQuery, producersData, servicesData, paymentsData, usersData]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowResults(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleResultClick = (path: string) => {
    navigate(path);
    setSearchQuery("");
    setShowResults(false);
  };
  return (
    <header className="sticky top-0 flex w-full bg-white border-gray-200 z-99999 dark:border-gray-800 dark:bg-gray-900 lg:border-b">
      <div className="flex items-center justify-between w-full gap-4 px-5 py-4 shadow-theme-md lg:px-7.5 xl:px-10 lg:shadow-none">
        <div className="flex items-center gap-2 sm:gap-4">
          <button
            onClick={handleToggle}
            className="z-99999 block rounded-sm border border-gray-200 bg-white p-1.5 shadow-theme-sm dark:border-gray-800 dark:bg-gray-900 lg:hidden"
          >
            <svg
              className="fill-gray-700 dark:fill-white"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M19 4C19 4.55228 18.5523 5 18 5L2 5C1.44772 5 1 4.55228 1 4C1 3.44772 1.44772 3 2 3L18 3C18.5523 3 19 3.44772 19 4ZM19 10C19 10.5523 18.5523 11 18 11H2C1.44772 11 1 10.5523 1 10C1 9.44772 1.44772 9 2 9H18C18.5523 9 19 9.44772 19 10ZM18 17C18.5523 17 19 16.5523 19 16C19 15.4477 18.5523 15 18 15H2C1.44772 15 1 15.4477 1 16C1 16.5523 1.44772 17 2 17H18Z"
                fill=""
              />
            </svg>
          </button>

          <div className="hidden lg:block relative" ref={dropdownRef}>
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="relative">
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => searchQuery && setShowResults(true)}
                  className="dark:bg-dark-900 h-11 w-full rounded-lg border border-gray-200 bg-transparent py-2.5 pl-12 pr-14 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-none focus:ring focus:ring-brand-500/10 dark:border-gray-800 dark:bg-gray-900 dark:bg-white/[0.03] dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800 xl:w-[430px]"
                />

                <span className="absolute -translate-y-1/2 pointer-events-none left-4 top-1/2">
                  <svg
                    className="fill-gray-500 dark:fill-gray-400"
                    width="18"
                    height="18"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M3.04175 9.37363C3.04175 5.87693 5.87711 3.04199 9.37508 3.04199C12.8731 3.04199 15.7084 5.87693 15.7084 9.37363C15.7084 12.8703 12.8731 15.7053 9.37508 15.7053C5.87711 15.7053 3.04175 12.8703 3.04175 9.37363ZM9.37508 1.54199C5.04902 1.54199 1.54175 5.04817 1.54175 9.37363C1.54175 13.6991 5.04902 17.2053 9.37508 17.2053C11.2674 17.2053 13.003 16.5344 14.357 15.4176L17.177 18.238C17.4699 18.5309 17.9448 18.5309 18.2377 18.238C18.5306 17.9451 18.5306 17.4703 18.2377 17.1774L15.418 14.3573C16.5365 13.0033 17.2084 11.2669 17.2084 9.37363C17.2084 5.04817 13.7011 1.54199 9.37508 1.54199Z"
                      fill=""
                    />
                  </svg>
                </span>
              </div>
            </form>

            {/* Search Results Dropdown */}
            {showResults && (
              <div className="absolute top-full mt-2 w-full xl:w-[430px] bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-xl max-h-96 overflow-y-auto z-50">
                {searchResults.length === 0 ? (
                  <div className="px-4 py-6 text-center text-gray-500 dark:text-gray-400">
                    <p className="text-sm">No results found for "{searchQuery}"</p>
                  </div>
                ) : (
                  <div className="py-2">
                    {searchResults.map((item, index) => (
                      <button
                        key={`${item.type}-${item.id || index}`}
                        onClick={() => handleResultClick(item.path)}
                        className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-left"
                      >
                        <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-xs font-semibold ${item.type === 'Producer' ? 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400' :
                            item.type === 'Service' ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400' :
                              item.type === 'Payment' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' :
                                item.type === 'User' ? 'bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400' :
                                  'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                          }`}>
                          {item.type[0]}
                        </div>
                        <div className="flex-1">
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
            )}
          </div>
        </div>
        <div
          className={`${isApplicationMenuOpen ? "flex" : "hidden"
            } items-center justify-between w-full gap-4 px-5 py-4 lg:flex shadow-theme-md lg:justify-end lg:px-0 lg:shadow-none`}
        >
          <div className="flex items-center gap-3 2xsm:gap-7">
            <ThemeToggleButton /> 
          </div>

          <UserDropdown />
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
