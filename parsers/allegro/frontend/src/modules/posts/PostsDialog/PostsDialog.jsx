// src/modules/posts/PostsDialog.jsx

import PropTypes from 'prop-types';
import { useFormik } from 'formik';
import { useState, useEffect } from 'react';
import {
    FileField,
    InputsGroup,
    InputsGroupsWrapper
} from './PostsDialog.styled.jsx';
import InputField from 'shared/components/dialog/InputField';
import Dialog from 'shared/components/dialog/Dialog';
import DialogForm from 'shared/components/dialog/DialogForm';
import DialogActions from 'shared/components/dialog/DialogActions';
import FormButton from 'shared/components/buttons/FormButton';
import DialogTitle from 'shared/components/dialog/DialogTitle';
import { IconButton, CircularProgress } from '@mui/material';
import HiddenInput from 'shared/components/dialog/HiddenInput';
import { LuPaperclip, LuX } from 'react-icons/lu';
import axios from 'axios';
import { toast } from 'react-toastify';

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

// Константы для формулы
const MARKUP = 3.045;
const EBAY_FEE = 0.25;
const EXCHANGE_RATE = 4.1;

// Функция для расчёта рекомендованной цены в PLN
function calcRecommendedPricePln(cPln, markup = MARKUP, ebayFee = EBAY_FEE) {
    return (cPln * markup) / (1 - ebayFee);
}

// Генерация шаблона описания
function buildDescriptionTemplate({
                                      brand = '',
                                      model = '',
                                      partName = '',
                                      side = '',
                                      oemNumber1 = '',
                                      oemNumber2 = '',
                                      itemName = '',
                                      linkedVehicles = ''
                                  }) {
    return `
${brand} ${model} ${partName} ${side} Genuine ${oemNumber1} ${oemNumber2}

Item Name: ${itemName}
Brand: ${brand}
OEM Numbers: ${oemNumber1} / ${oemNumber2}

Package Contains: ${oemNumber1} (1 pcs) + ${oemNumber2} (1 pcs)

Linked Vehicles:
${linkedVehicles}

IT IS THE BUYER'S RESPONSIBILITY TO MAKE SURE THAT THE PART WILL FIT THEIR VEHICLE.
IF YOU ARE NOT SURE, PLEASE CONTACT US TO CHECK THE FITMENT!

IF YOU ARE IN SEARCH OF ANY OTHER USED PARTS FOR YOUR CAR, PLEASE CONTACT ME WITH THE PART NUMBER
AND I WILL DO MY BEST TO HELP YOU.
`.trim();
}

export default function EbayDialog({ item, isOpen, onClose }) {
    // Состояние фотографий
    const [photos, setPhotos] = useState(item?.photos ?? []);

    // Состояние загрузки
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Состояние результата листинга
    const [listingResult, setListingResult] = useState(null);

    // Удалить фото
    const removePhoto = (index) => {
        setPhotos((prev) => prev.filter((_, i) => i !== index));
    };

    // Добавить фото
    const onFileUpload = (event) => {
        const newFiles = Array.from(event.target.files || []);
        if (!newFiles.length) return;
        setPhotos((prev) => [...prev, ...newFiles]);
    };

    // Описание
    const defaultDescription = buildDescriptionTemplate({
        brand: item?.producent_części ?? '',
        model: '',
        partName: item?.title ?? '',
        side: item?.strona_zabudowy ?? '',
        oemNumber1: item?.numer_katalogowy_części ?? '',
        oemNumber2: '',
        itemName: item?.title ?? '',
        linkedVehicles: ''
    });

    // Начальные значения
    const initialValues = {
        title: item?.title ?? '',
        price: item?.price ?? '',
        sku: item?.ebaySKU ?? '', // Автоматически подставляем ebaySKU из item
        stock: item?.quantity ? String(item.quantity) : '',
        category: item?.category ?? '',
        mpn: item?.numer_katalogowy_części ?? '',
        brand: item?.producent_części ?? '',
        description: defaultDescription
    };

    // Сабмит формы
    const onSubmit = async (values, { resetForm }) => {
        try {
            setIsSubmitting(true);
            console.log('[EbayDialog] Form values =>', values);

            const formData = new FormData();
            formData.append('product_id', item?.SKU || '');
            formData.append('ebaySKU', values.sku || '');
            formData.append('title', values.title || '');
            formData.append('price', values.price || '');
            formData.append('stock', values.stock || '');
            formData.append('category', values.category || '');
            formData.append('mpn', values.mpn || '');
            formData.append('brand', values.brand || '');
            formData.append('description', values.description || '');

            photos.forEach((photoItem) => {
                if (typeof photoItem === 'string') {
                    formData.append('existingPhotos[]', photoItem);
                } else {
                    formData.append('photoFiles[]', photoItem);
                }
            });

            const response = await axios.post(
                `${API_URL}/list-on-ebay`,
                formData,
                { headers: { 'Content-Type': 'multipart/form-data' } }
            );

            if (response.data?.success) {
                setListingResult(response.data); // Сохраняем результат (включая ebaySKU)
                toast.success('Item listed on eBay successfully!');
            } else {
                toast.error(response.data?.message || 'Failed to list item on eBay');
            }
        } catch (err) {
            console.error('[EbayDialog] error =>', err);
            toast.error('Error listing item on eBay.');
        } finally {
            setIsSubmitting(false);
        }
    };

    // Настройка Formik
    const {
        handleSubmit,
        values,
        handleChange,
        touched,
        errors,
        resetForm,
        setFieldValue
    } = useFormik({
        initialValues,
        enableReinitialize: true,
        onSubmit
    });

    // При загрузке / изменении item
    useEffect(() => {
        if (item?.price && item?.shippingPriceNaAdres) {
            const purchasePrice = parseFloat(item.price) || 0;
            const shipping = parseFloat(item.shippingPriceNaAdres) || 0;
            const cPln = purchasePrice + shipping;
            const recommendedPln = calcRecommendedPricePln(cPln);
            setPriceUsd((recommendedPln / EXCHANGE_RATE).toFixed(2));
            setFieldValue('price', recommendedPln.toFixed(2));
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [item]);

    // Price (USD) — не редактируемое
    const [priceUsd, setPriceUsd] = useState('');

    // Следим за changes в PLN
    useEffect(() => {
        const plnVal = parseFloat(values.price) || 0;
        const usdVal = plnVal / EXCHANGE_RATE;
        setPriceUsd(usdVal.toFixed(2));
    }, [values.price]);

    if (!isOpen) return null;

    return (
        <Dialog isOpen={isOpen} onClose={onClose} size="wide">
            <DialogTitle title="Add new listing to eBay" />

            {listingResult ? (
                // После успешного листинга показываем результат
                <div style={{ padding: '20px' }}>
                    <p style={{ color: 'green', fontSize: '16px', marginBottom: '10px' }}>
                        Item listed on eBay successfully!
                    </p>
                    <p><strong>eBay SKU:</strong> {listingResult.ebaySKU}</p>
                    <p><strong>Item ID:</strong> {listingResult.ItemID}</p>
                    <p>
                        <strong>Listing URL:</strong>{' '}
                        <a href={listingResult.ListingURL} target="_blank" rel="noopener noreferrer">
                            {listingResult.ListingURL}
                        </a>
                    </p>
                    <DialogActions>
                        <FormButton
                            type="button"
                            color="primary"
                            onClick={() => {
                                setListingResult(null); // Сбрасываем результат
                                resetForm();
                                onClose();
                            }}
                        >
                            Close
                        </FormButton>
                    </DialogActions>
                </div>
            ) : (
                // Форма для заполнения
                <>
                    <DialogForm formId="ebay-list-form" onSubmit={handleSubmit}>
                        <InputsGroupsWrapper>
                            {/* Основные поля */}
                            <InputsGroup>
                                {/* Title */}
                                <label htmlFor="title">Title</label>
                                <InputField
                                    fullWidth
                                    id="title"
                                    name="title"
                                    placeholder="Title"
                                    value={values.title}
                                    onChange={handleChange}
                                    disabled={isSubmitting}
                                    error={!!errors.title}
                                    helperText={touched.title && errors.title}
                                />

                                {/* Price (PLN) */}
                                <label htmlFor="price">Price (PLN)</label>
                                <InputField
                                    fullWidth
                                    id="price"
                                    name="price"
                                    placeholder="Price in PLN"
                                    value={values.price}
                                    onChange={handleChange}
                                    disabled={isSubmitting}
                                />

                                {/* Price (USD) */}
                                <label>Price (USD)</label>
                                <InputField
                                    fullWidth
                                    readOnly
                                    value={priceUsd}
                                />

                                {/* eBay SKU */}
                                <label htmlFor="sku">eBay SKU</label>
                                <InputField
                                    fullWidth
                                    id="sku"
                                    name="sku"
                                    placeholder="eBay SKU"
                                    value={values.sku} // Автоматически подставляется из item.ebaySKU
                                    onChange={handleChange}
                                    disabled={isSubmitting}
                                />

                                {/* Stock */}
                                <label htmlFor="stock">Stock</label>
                                <InputField
                                    fullWidth
                                    id="stock"
                                    name="stock"
                                    placeholder="Stock"
                                    value={values.stock}
                                    onChange={handleChange}
                                    disabled={isSubmitting}
                                />

                                {/* Category */}
                                <label htmlFor="category">Category</label>
                                <InputField
                                    fullWidth
                                    id="category"
                                    name="category"
                                    placeholder="Category"
                                    value={values.category}
                                    onChange={handleChange}
                                    disabled={isSubmitting}
                                />

                                {/* MPN */}
                                <label htmlFor="mpn">MPN</label>
                                <InputField
                                    fullWidth
                                    id="mpn"
                                    name="mpn"
                                    placeholder="MPN"
                                    value={values.mpn}
                                    onChange={handleChange}
                                    disabled={isSubmitting}
                                />

                                {/* Brand */}
                                <label htmlFor="brand">Brand</label>
                                <InputField
                                    fullWidth
                                    id="brand"
                                    name="brand"
                                    placeholder="Brand"
                                    value={values.brand}
                                    onChange={handleChange}
                                    disabled={isSubmitting}
                                />
                            </InputsGroup>

                            {/* Описание + Фото */}
                            <InputsGroup>
                                <label htmlFor="description">Description</label>
                                <InputField
                                    fullWidth
                                    multiline
                                    minRows={5}
                                    id="description"
                                    name="description"
                                    placeholder="Description"
                                    value={values.description}
                                    onChange={handleChange}
                                    disabled={isSubmitting}
                                />

                                <label>Photos</label>
                                <FileField>
                                    <IconButton component="label" disabled={isSubmitting}>
                                        <LuPaperclip />
                                        <HiddenInput
                                            multiple
                                            accept="image/*"
                                            onChange={onFileUpload}
                                        />
                                    </IconButton>
                                </FileField>

                                <div style={{ marginTop: '8px' }}>
                                    {photos.map((photoItem, idx) => {
                                        const keyStr = `photo-${idx}`;
                                        const src = (typeof photoItem === 'string')
                                            ? photoItem
                                            : URL.createObjectURL(photoItem);

                                        return (
                                            <div
                                                key={keyStr}
                                                style={{
                                                    display: 'inline-block',
                                                    margin: '0 8px 8px 0',
                                                    textAlign: 'center'
                                                }}
                                            >
                                                <img
                                                    src={src}
                                                    alt={keyStr}
                                                    style={{
                                                        width: 80,
                                                        height: 'auto',
                                                        objectFit: 'cover',
                                                        borderRadius: 4,
                                                        display: 'block'
                                                    }}
                                                />
                                                <IconButton
                                                    onClick={() => removePhoto(idx)}
                                                    style={{ marginTop: 4 }}
                                                    disabled={isSubmitting}
                                                >
                                                    <LuX />
                                                </IconButton>
                                            </div>
                                        );
                                    })}
                                </div>
                            </InputsGroup>
                        </InputsGroupsWrapper>
                    </DialogForm>

                    <DialogActions>
                        <FormButton
                            type="button"
                            color="secondary"
                            onClick={() => {
                                setListingResult(null); // Сбрасываем результат
                                resetForm();
                                onClose();
                            }}
                            disabled={isSubmitting}
                        >
                            Cancel
                        </FormButton>

                        <FormButton
                            formId="ebay-list-form"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <>
                                    <CircularProgress size={20} style={{ marginRight: 8 }} />
                                    Listing...
                                </>
                            ) : (
                                item ? 'Done' : 'Add'
                            )}
                        </FormButton>
                    </DialogActions>
                </>
            )}
        </Dialog>
    );
}

EbayDialog.propTypes = {
    item: PropTypes.object,
    isOpen: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired
};
