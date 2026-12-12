import { useState, useEffect } from "react";
import axios from 'axios';
import { LuPlus } from "react-icons/lu";
import EditButton from "shared/components/buttons/MoreButton";
import MainButton from "shared/components/buttons/MainButton";
import MainDataGrid from "shared/components/grid/DataGrid/MainDataGrid";
import PageTitle from "shared/components/common/PageTitle";
import GridRowMenu from "shared/components/grid/GridRowMenu";
import { useNavigate, useSearch } from "@tanstack/react-router";
import SellersDialog from "modules/sellers/SellersDialog";
import AlertDialog from "shared/components/dialog/AlertDialog";

const API_URL = import.meta.env.VITE_API_URL;

export default function SellersPage() {
    const [isOpenEditDialog, setIsOpenEditDialog] = useState(false);
    const [itemId, setItemId] = useState(null);
    const [itemName, setItemName] = useState(null);
    const [anchor, setAnchor] = useState(null);
    const [isOpenDeleteAlert, setIsOpenDeleteAlert] = useState(false);

    const [sellers, setSellers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [totalPages, setTotalPages] = useState(0);

    const { page = 1, limit = 24 } = useSearch({ strict: false });
    const navigate = useNavigate();

    // Загружаем список продавцов при монтировании / смене пагинации
    useEffect(() => {
        const fetchSellers = async () => {
            try {
                setLoading(true);
                const url = `${API_URL}/sellers?page=${page}&limit=${limit}`;
                const response = await axios.get(url);

                console.log('Fetched sellers:', response.data);

                if (response.data.sellers?.length) {
                    setSellers(response.data.sellers);
                    setTotalPages(response.data.totalPages);
                } else {
                    setSellers([]);
                }
                setLoading(false);
            } catch (error) {
                console.error("Ошибка при получении данных продавцов:", error);
                setLoading(false);
            }
        };
        fetchSellers();
    }, [page, limit]);

    // Функция открытия диалога Add/Edit
    const onEditDialog = (id) => {
        setAnchor(null);
        setItemId(id); // если null => Add
        setIsOpenEditDialog(!isOpenEditDialog);
    };

    // Функция открытия диалога подтверждения удаления
    const onDeleteAlertToggle = (id, name) => {
        setAnchor(null);
        setItemId(id);
        setItemName(name);
        setIsOpenDeleteAlert(!isOpenDeleteAlert);
    };

    // Удаление
    const handleDeleteSeller = async () => {
        try {
            await axios.delete(`${API_URL}/sellers/${itemId}`);
            setSellers(prev => prev.filter(s => s._id !== itemId));
            setIsOpenDeleteAlert(false);
        } catch (error) {
            console.error("Ошибка при удалении продавца:", error);
        }
    };

    // Находим «текущего» продавца (если itemId != null => Edit)
    const currentSeller = sellers.find(s => s._id === itemId);

    // Универсальное сохранение (Add или Edit)
    const handleSaveSeller = async (formValues) => {
        try {
            if (currentSeller) {
                // Редактирование => PATCH
                await axios.patch(`${API_URL}/sellers/${currentSeller._id}`, formValues);

                // Обновляем в локальном массиве
                setSellers(prev =>
                    prev.map(s => s._id === currentSeller._id
                        ? { ...s, ...formValues }
                        : s
                    )
                );
            } else {
                // Создание => POST
                const response = await axios.post(`${API_URL}/sellers`, formValues);
                const insertedId = response.data.inserted_id;

                setSellers(prev => [...prev, { ...formValues, _id: insertedId }]);
            }
        } catch (error) {
            console.error("Ошибка при сохранении продавца:", error);
        }
    };

    // Колонки
    const columns = [
        { name: 'Name', key: 'sellerName', width: '30%' },
        { name: 'Type', key: 'sellerType', width: '15%' },
        { name: 'Link', key: 'sellerLink', width: '45%' },
        {
            name: '',
            key: 'actions',
            cellClass: () => 'actions',
            renderCell: ({ row }) => (
                <EditButton onClick={(event) => {
                    setItemId(row._id);
                    setAnchor(event.currentTarget);
                    setItemName(row.sellerName);
                }} />
            )
        },
    ];

    return (
        <>
            <PageTitle title="Sellers" />

            {/* Кнопка "Add new seller" => onEditDialog(null) */}
            <MainButton onClick={() => onEditDialog(null)}>
                <LuPlus />
                Add new seller
            </MainButton>

            {loading ? (
                <p>Loading sellers...</p>
            ) : (
                <MainDataGrid
                    columns={columns}
                    rows={sellers}
                    marginTop={21}
                    currentPage={page}
                    limit={limit}
                    totalPages={totalPages}
                    scrollable
                    pagination
                    onPageChange={(newPage) => navigate({ search: { page: newPage } })}
                />
            )}

            {anchor && (
                <GridRowMenu
                    anchorEl={anchor}
                    onClose={() => setAnchor(null)}
                    onEdit={() => onEditDialog(itemId)}
                    onDelete={() => onDeleteAlertToggle(itemId, itemName)}
                />
            )}

            {isOpenEditDialog && (
                <SellersDialog
                    isOpen={isOpenEditDialog}
                    onClose={() => onEditDialog(null)}
                    // передаём либо undefined, либо объект
                    seller={currentSeller}
                    // передаём универсальную функцию
                    onSave={handleSaveSeller}
                />
            )}

            {isOpenDeleteAlert && (
                <AlertDialog
                    open={isOpenDeleteAlert}
                    onClose={onDeleteAlertToggle}
                    handleYes={handleDeleteSeller}
                    title="Delete seller?"
                    name={itemName}
                />
            )}
        </>
    );
}
