// src/pages/ProductsPage.jsx

import { useState, useEffect } from "react";
import axios from 'axios';
import { LuPlus } from "react-icons/lu";
import MainButton from "shared/components/buttons/MainButton";
import MainDataGrid from "shared/components/grid/DataGrid/MainDataGrid";
import Line from "shared/components/common/Line";
import PageTitle from "shared/components/common/PageTitle";
import SearchTools from "shared/components/searchTools/SearchTools";
import SearchToolsButton from "shared/components/searchTools/SearchToolsButton";
import { useNavigate, useSearch } from "@tanstack/react-router";
import ProductsDialog from "modules/products/ProductsDialog";

// Импортируем eBay-модалку (PostsDialog) под именем EbayDialog:
import EbayDialog from "modules/posts/PostsDialog";

import SearchField from "modules/common/SearchField";
import CardGrid from "shared/components/grid/CardGrid";
import CategoriesCard from "shared/components/categories/CategoriesCard";
import ProductsFilter from "modules/products/ProductsFilter";
import breaksImage from '../../images/defaultPost.png';
import Modal from "@mui/material/Modal";
import ReactPaginate from "react-paginate";
import "react-toastify/dist/ReactToastify.css";

import { PaginationContainer, Select } from "shared/components/grid/DataGrid/MainDataGrid.styled.jsx";

// Если у вас в .env задан VITE_API_URL, то:
const API_URL = import.meta.env.VITE_API_URL;

export default function ProductsPage() {
    const navigate = useNavigate();

    // Извлекаем параметры поиска из URL (react-router)
    const {
        search: searchParam = '',
        category: categoryParam = '',
        page: pageParam = '1',
        limit: limitParam = '20'
    } = useSearch({ strict: false });

    // Состояния для обычной модалки «Add new item»
    const [isOpenEditDialog, setIsOpenEditDialog] = useState(false);
    const [itemId, setItemId] = useState(null);

    // Состояния для выбора категорий
    const [isOpenCategories, setIsOpenCategories] = useState(false);
    const [filterAnchor, setFilterAnchor] = useState(null);

    // Состояния для eBay-модалки
    const [isOpenEbayDialog, setIsOpenEbayDialog] = useState(false);
    const [ebayItem, setEbayItem] = useState(null);

    // Список товаров, категорий
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    // Состояния для загрузки (loading), ошибок и пр.
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Параметры фильтрации/поиска
    const [search, setSearch] = useState(searchParam);
    const [selectedCategory, setSelectedCategory] = useState(categoryParam);
    const [currentPage, setCurrentPage] = useState(parseInt(pageParam, 10) || 1);
    const [itemsPerPage, setItemsPerPage] = useState(parseInt(limitParam, 10) || 12);
    const [totalPages, setTotalPages] = useState(0);

    //
    // 1) Кнопка «On eBay» (в таблице)
    //
    function OnEbayButton({ product }) {
        const handleClick = async () => {
            try {
                // Запрашиваем eBay SKU с бэкенда, используя dry_run=True
                const formData = new FormData();
                formData.append('product_id', product.SKU);
                formData.append('dry_run', 'True');

                const response = await axios.post(`${API_URL}/list-on-ebay`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });

                const ebaySKU = response.data.ebaySKU;

                // Добавляем ebaySKU к продукту
                const updatedProduct = { ...product, ebaySKU };

                // Запоминаем товар с ebaySKU и открываем EbayDialog
                setEbayItem(updatedProduct);
                setIsOpenEbayDialog(true);
            } catch (error) {
                console.error('Ошибка при получении eBay SKU:', error);
                // Если ошибка, открываем модалку без ebaySKU
                setEbayItem(product);
                setIsOpenEbayDialog(true);
            }
        };

        return (
            <button
                onClick={handleClick}
                style={{
                    backgroundColor: '#6c757d',
                    color: 'white',
                    padding: '5px 8px',
                    fontSize: '12px',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                }}
            >
                On eBay
            </button>
        );
    }

    //
    // 2) Колонки таблицы
    //
    const columns = [
        { key: 'numer_katalogowy_części', name: 'MPN' },
        {
            key: 'SKU',
            name: 'SKU',
            renderCell: ({ row }) => row.SKU
        },
        { key: 'producent_części', name: 'Brand' },
        { key: 'title', name: 'Item name' },
        {
            key: 'Status',
            name: 'On eBay',
            renderCell: ({ row }) => <OnEbayButton product={row} />
        },
        { key: 'quantity', name: 'Stock' },
        { key: 'sellerName', name: 'Supplier' },
        { key: 'price', name: 'Supplier Price Out of Date' },
        {
            key: 'productLink',
            name: 'Link',
            renderCell: ({ row }) => {
                if (!row.productLink) {
                    return 'No Link';
                }
                return (
                    <button
                        onClick={() => window.open(row.productLink, '_blank')}
                        style={{
                            backgroundColor: '#007bff',
                            color: 'white',
                            padding: '5px 8px',
                            fontSize: '12px',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer'
                        }}
                    >
                        Open
                    </button>
                );
            }
        },
        {
            key: 'photos',
            name: 'Photo',
            renderCell: ({ row }) =>
                row.photos?.[0]
                    ? <img src={row.photos[0]} alt="Product" width={50} />
                    : 'No Photo'
        }
    ];

    //
    // 3) Открыть "Add new item" (ProductsDialog)
    //
    const onEditDialog = (sku) => {
        setItemId(sku);
        setIsOpenEditDialog(!isOpenEditDialog);
    };

    //
    // 4) Фильтр / поиск
    //
    const onFilter = (event) => {
        setFilterAnchor(event.currentTarget);
    };

    const onSearch = (value) => {
        setSearch(value);
        setCurrentPage(1);
        navigate({
            search: prev => ({
                ...prev,
                search: value,
                page: 1
            })
        });
    };

    //
    // 5) Загрузка списка товаров
    //
    const fetchProducts = async (categoryName, searchValue, currPage, limitVal) => {
        try {
            setLoading(true);
            setError(null);

            let url = `${API_URL}/products`;
            const params = [];

            if (categoryName) {
                params.push(`category=${encodeURIComponent(categoryName)}`);
            }
            if (searchValue) {
                params.push(`search=${encodeURIComponent(searchValue)}`);
            }
            if (currPage && limitVal) {
                params.push(`page=${currPage}`);
                params.push(`limit=${limitVal}`);
            }

            if (params.length > 0) {
                url += '?' + params.join('&');
            }

            const response = await axios.get(url);
            console.log('Response data:', response.data);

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

    //
    // 6) Выбор категории
    //
    const onCategory = (categoryName) => {
        setSelectedCategory(categoryName);
        setCurrentPage(1);
        navigate({
            search: prev => ({
                ...prev,
                category: categoryName,
                page: 1
            })
        });
        setIsOpenCategories(false);
    };

    const resetFilters = () => {
        setSelectedCategory('');
        setSearch('');
        setCurrentPage(1);
        setItemsPerPage(12);
        navigate({
            search: () => ({
                page: 1,
                limit: 12
            })
        });
        fetchProducts('', '', 1, 12);
    };

    const openCategories = () => {
        setIsOpenCategories(true);
    };

    //
    // 7) Пагинация
    //
    const handlePageChange = (selectedItem) => {
        const newPage = selectedItem.selected + 1;
        if (newPage !== currentPage && newPage >= 1 && newPage <= totalPages) {
            setCurrentPage(newPage);
            navigate({
                search: prev => ({
                    ...prev,
                    page: newPage
                })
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
            })
        });
    };

    //
    // 8) useEffect: подгрузка и обновление
    //
    useEffect(() => {
        setSearch(searchParam);
        setSelectedCategory(categoryParam);
        setCurrentPage(parseInt(pageParam, 10) || 1);
        setItemsPerPage(parseInt(limitParam, 10) || 12);
    }, [searchParam, categoryParam, pageParam, limitParam]);

    useEffect(() => {
        // При изменении search, category, currentPage, itemsPerPage — рефрешим товары
        fetchProducts(selectedCategory, search, currentPage, itemsPerPage);
    }, [selectedCategory, search, currentPage, itemsPerPage]);

    useEffect(() => {
        // Загружаем список категорий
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
    }, []);

    //
    // 9) Рендер
    //
    return (
        <>
            <PageTitle title="Products" />

            <SearchField
                buttonColor="primary"
                buttonText="Search"
                placeholder="Search"
                onClick={onSearch}
            />
            <Line sx={{ marginBottom: '21px' }} />

            <MainButton onClick={() => onEditDialog(null)}>
                <LuPlus />
                Add new item
            </MainButton>

            <SearchTools isOpenFilter={!!filterAnchor} onSettings={onFilter}>
                <SearchToolsButton
                    text="All items"
                    active={!isOpenCategories && selectedCategory === ''}
                    onClick={resetFilters}
                />
                <SearchToolsButton
                    text={selectedCategory ? selectedCategory : "By Category"}
                    active={isOpenCategories || selectedCategory !== ''}
                    onClick={openCategories}
                />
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
                label=""
                className=""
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

            {/* Модалка выбора категории */}
            <Modal
                open={isOpenCategories}
                onClose={() => setIsOpenCategories(false)}
                aria-labelledby="categories-modal-title"
                aria-describedby="categories-modal-description"
            >
                <div
                    style={{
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
                        maxWidth: '600px'
                    }}
                >
                    <h2 id="categories-modal-title">Select Category</h2>
                    <CardGrid>
                        {categories.map((categoryItem) => (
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

            {loading && (
                <div style={{ textAlign: 'center', marginTop: '20px' }}>
                    Loading...
                </div>
            )}
            {error && (
                <div style={{ color: 'red', textAlign: 'center', marginTop: '20px' }}>
                    {error}
                </div>
            )}

            {filterAnchor && (
                <ProductsFilter
                    anchorEl={filterAnchor}
                    onClose={() => setFilterAnchor(null)}
                />
            )}

            {/* Модалка "Add new item" */}
            {isOpenEditDialog && (
                <ProductsDialog
                    isOpen={isOpenEditDialog}
                    onClose={() => setIsOpenEditDialog(false)}
                    itemId={itemId}
                />
            )}

            {/* Модалка "Add new listing to eBay" */}
            {isOpenEbayDialog && (
                <EbayDialog
                    isOpen={isOpenEbayDialog}
                    onClose={() => setIsOpenEbayDialog(false)}
                    item={ebayItem}
                />
            )}
        </>
    );
}
