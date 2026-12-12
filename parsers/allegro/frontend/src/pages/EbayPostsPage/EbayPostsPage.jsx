// src/pages/EbayPostsPage.jsx

import { useState, useEffect } from "react";
import axios from 'axios';
import MainDataGrid from "shared/components/grid/DataGrid/MainDataGrid";
import PageTitle from "shared/components/common/PageTitle";
import SearchTools from "shared/components/searchTools/SearchTools";
import SearchToolsButton from "shared/components/searchTools/SearchToolsButton";
import { useNavigate, useSearch } from "@tanstack/react-router";
import SearchField from "modules/common/SearchField";
import CardGrid from "shared/components/grid/CardGrid";
import CategoriesCard from "shared/components/categories/CategoriesCard";
import breaksImage from '../../images/defaultPost.png';
import Modal from '@mui/material/Modal';
import ReactPaginate from 'react-paginate';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Menu, MenuItem } from '@mui/material'; // Удалил Button, заменил на SearchToolsButton

import { PaginationContainer, Select } from "shared/components/grid/DataGrid/MainDataGrid.styled.jsx";

export default function EbayPostsPage() {
    const API_URL = import.meta.env.VITE_API_URL;

    const navigate = useNavigate();
    const {
        search: searchParam = '',
        category: categoryParam = '',
        page: pageParam = '1',
        limit: limitParam = '12',
        sortOrder: sortOrderParam = '',
    } = useSearch({ strict: false });

    const [isOpenCategories, setIsOpenCategories] = useState(false);
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [search, setSearch] = useState(searchParam);
    const [selectedCategory, setSelectedCategory] = useState(categoryParam);
    const [currentPage, setCurrentPage] = useState(parseInt(pageParam, 10) || 1);
    const [itemsPerPage, setItemsPerPage] = useState(parseInt(limitParam, 10) || 12);
    const [totalPages, setTotalPages] = useState(0);
    const [sortOrder, setSortOrder] = useState(sortOrderParam);

    const [anchorEl, setAnchorEl] = useState(null);
    const openSortMenu = Boolean(anchorEl);

    const columns = [
        {
            key: 'numer_katalogowy_części',
            name: 'MPN',
        },
        {
            key: 'SKU',
            name: 'SKU',
            renderCell: ({ row }) => row.SKU,
        },
        {
            key: 'producent_części',
            name: 'Brand',
        },
        {
            key: 'title',
            name: 'Item name',
        },
        {
            key: 'quantity',
            name: 'Stock',
        },
        {
            key: 'sellerName',
            name: 'Supplier',
        },
        {
            key: 'price',
            name: 'Supplier Price Out of Date',
        },
        {
            key: 'photos',
            name: 'Photo',
            renderCell: ({ row }) => row.photos?.[0] ? <img src={row.photos[0]} alt="Product" width={50} /> : 'No Photo',
        },
    ];

    const onSearch = (value) => {
        setSearch(value);
        setCurrentPage(1);
        navigate({
            search: prev => ({
                ...prev,
                search: value,
                page: 1,
            }),
        });
    };

    const fetchProducts = async (categoryName, searchValue, currentPage, itemsPerPage, sortOrder) => {
        try {
            setLoading(true);
            setError(null);
            let url = `${API_URL}/products`;
            const params = [];

            params.push(`status=true`);

            if (categoryName) {
                params.push(`category=${encodeURIComponent(categoryName)}`);
            }

            if (searchValue) {
                params.push(`search=${encodeURIComponent(searchValue)}`);
            }

            if (sortOrder) {
                params.push(`sortOrder=${encodeURIComponent(sortOrder)}`);
            }

            if (currentPage && itemsPerPage) {
                params.push(`page=${currentPage}`);
                params.push(`limit=${itemsPerPage}`);
            }

            if (params.length > 0) {
                url += '?' + params.join('&');
            }

            const response = await axios.get(url);

            if (response.data && response.data.products?.length !== undefined) {
                setProducts(response.data.products);
                setTotalPages(response.data.totalPages || 1);
            } else {
                setProducts([]);
                setTotalPages(1);
                console.error('No data received from the server');
            }

            setLoading(false);
        } catch (error) {
            console.error('Ошибка при получении данных:', error);
            setError('Failed to load products. Please try again later.');
            setLoading(false);
        }
    };

    const onCategory = (categoryName) => {
        setSelectedCategory(categoryName);
        setCurrentPage(1);
        navigate({
            search: prev => ({
                ...prev,
                category: categoryName,
                page: 1,
            }),
        });
        setIsOpenCategories(false);
    };

    const resetFilters = () => {
        setSelectedCategory('');
        setSearch('');
        setSortOrder('');
        setCurrentPage(1);
        setItemsPerPage(12);
        navigate({
            search: () => ({
                page: 1,
                limit: 12,
                search: '',
                category: '',
                sortOrder: '',
            }),
        });
        fetchProducts('', '', 1, 12, '');
    };

    const openCategories = () => {
        setIsOpenCategories(true);
    };

    const handleSortMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleSortMenuClose = () => {
        setAnchorEl(null);
    };

    const handleSortSelection = (order) => {
        setSortOrder(order);
        setCurrentPage(1);
        navigate({
            search: prev => ({
                ...prev,
                sortOrder: order,
                page: 1,
            }),
        });
        handleSortMenuClose();
    };

    const handlePageChange = (selectedItem) => {
        const newPage = selectedItem.selected + 1;
        if (newPage !== currentPage && newPage >= 1 && newPage <= totalPages) {
            setCurrentPage(newPage);
            navigate({
                search: prev => ({
                    ...prev,
                    page: newPage
                }),
            });
        }
    };

    const handleItemsPerPageChange = (newLimit) => {
        setItemsPerPage(newLimit);
        setCurrentPage(1);
        navigate({
            search: prev => ({
                ...prev,
                limit: newLimit,
                page: 1
            }),
        });
    };

    useEffect(() => {
        setSearch(searchParam);
        setSelectedCategory(categoryParam);
        setCurrentPage(parseInt(pageParam, 10) || 1);
        setItemsPerPage(parseInt(limitParam, 10) || 12);
        setSortOrder(sortOrderParam);
    }, [searchParam, categoryParam, pageParam, limitParam, sortOrderParam]);

    useEffect(() => {
        fetchProducts(selectedCategory, search, currentPage, itemsPerPage, sortOrder);
    }, [selectedCategory, search, currentPage, itemsPerPage, sortOrder]);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                setLoading(true);
                const response = await axios.get(`${API_URL}/categories`);
                setCategories(response.data.data);
                setLoading(false);
            } catch (error) {
                console.error('Ошибка при загрузке категорий:', error);
                setLoading(false);
            }
        };

        fetchCategories();
    }, [API_URL]);

    return (
        <>
            <PageTitle title='eBay Listings' />
            <SearchField
                buttonColor='primary'
                buttonText='Search'
                placeholder="Search"
                onClick={onSearch}
            />
            <SearchTools>
                <SearchToolsButton
                    text="All listings"
                    active={!isOpenCategories && selectedCategory === '' && sortOrder === ''}
                    onClick={resetFilters}
                />
                <SearchToolsButton
                    text={selectedCategory ? selectedCategory : "By Category"}
                    active={isOpenCategories || selectedCategory !== ''}
                    onClick={openCategories}
                />
                <SearchToolsButton
                    text={sortOrder ? (sortOrder === 'new-to-old' ? 'New to Old' : 'Old to New') : 'Sort by Date'}
                    active={!!sortOrder}
                    onClick={handleSortMenuOpen}
                />
                <Menu
                    id="sort-menu"
                    anchorEl={anchorEl}
                    open={openSortMenu}
                    onClose={handleSortMenuClose}
                    MenuListProps={{
                        'aria-labelledby': 'sort-button',
                    }}
                >
                    <MenuItem onClick={() => handleSortSelection('new-to-old')}>New to Old</MenuItem>
                    <MenuItem onClick={() => handleSortSelection('old-to-new')}>Old to New</MenuItem>
                </Menu>
            </SearchTools>

            <MainDataGrid
                rows={products}
                columns={columns}
                marginTop={21}
                loading={loading}
                background={false}
                onCellClick={null}
                gridRef={null}
                footer={null}
                summaryRowHeight={null}
                rowHeight={48}
                renderRow={null}
                onRowsChange={null}
                noActions={false}
                label=''
                className=''
            />

            {totalPages > 1 && (
                <PaginationContainer>
                    <div className="pagination">
                        <ReactPaginate
                            previousLabel={'« Prev'}
                            nextLabel={'Next »'}
                            breakLabel={'...'}
                            breakClassName={'break-me'}
                            pageCount={totalPages}
                            marginPagesDisplayed={2}
                            pageRangeDisplayed={5}
                            onPageChange={handlePageChange}
                            containerClassName={'pagination'}
                            activeClassName={'active'}
                            disabledClassName={'disabled'}
                            forcePage={currentPage - 1}
                        />
                    </div>
                    <div className="items-per-page">
                        <label htmlFor="itemsPerPage">Items per page:</label>
                        <Select
                            id="itemsPerPage"
                            value={itemsPerPage}
                            onChange={(e) => handleItemsPerPageChange(parseInt(e.target.value, 10))}
                        >
                            <option value={5}>5</option>
                            <option value={10}>10</option>
                            <option value={12}>12</option>
                            <option value={20}>20</option>
                        </Select>
                    </div>
                </PaginationContainer>
            )}

            <Modal
                open={isOpenCategories}
                onClose={() => setIsOpenCategories(false)}
                aria-labelledby="categories-modal-title"
                aria-describedby="categories-modal-description"
            >
                <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    backgroundColor: 'white',
                    padding: '20px',
                    borderRadius: '8px',
                    boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
                    maxHeight: '80vh',
                    overflowY: 'auto',
                    width: '80%',
                    maxWidth: '600px',
                }}>
                    <h2 id="categories-modal-title">Select Category</h2>
                    <CardGrid>
                        {categories.map(categoryItem => (
                            <CategoriesCard
                                key={categoryItem.categoryName}
                                title={categoryItem.categoryName}
                                imageSrc={breaksImage}
                                onCardClick={() => onCategory(categoryItem.categoryName)}
                            />
                        ))}
                    </CardGrid>
                </div>
            </Modal>

            {loading && <div style={{ textAlign: 'center', marginTop: '20px' }}>Loading...</div>}
            {error && <div style={{ color: 'red', textAlign: 'center', marginTop: '20px' }}>{error}</div>}
        </>
    );
}
