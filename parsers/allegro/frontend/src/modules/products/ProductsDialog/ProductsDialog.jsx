import PropTypes from 'prop-types';
import { useFormik } from "formik";
import {
    FileField,
    FileName,
    InputsGroup,
    InputsGroupsWrapper
} from "./ProductsDialog.styled";
import InputField from "shared/components/dialog/InputField";
import Dialog from "shared/components/dialog/Dialog";
import DialogForm from "shared/components/dialog/DialogForm";
import DialogActions from "shared/components/dialog/DialogActions";
import FormButton from "shared/components/buttons/FormButton";
import DialogTitle from "shared/components/dialog/DialogTitle";
import Select from "shared/components/dialog/Select";
import { IconButton, MenuItem } from "@mui/material";
import HiddenInput from "shared/components/dialog/HiddenInput";
import { LuPaperclip, LuX } from "react-icons/lu";
import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const API_URL = import.meta.env.VITE_API_URL;

export default function ProductsDialog({ item, isOpen, onClose }) {
    // Состояние для одного загружаемого фото
    const [photo, setPhoto] = useState(null);

    // Пример вариантов Stock
    const stockOptions = ["In stock", "Out of stock", "Limited"];

    // Сабмит формы => POST /products
    const onSubmit = async (values) => {
        try {
            console.log("[ProductsDialog] form values =>", values);

            // Формируем payload
            const payload = {
                MPN: values.MPN,
                SKU: values.SKU,
                brand: values.brand,
                name: values.name,
                stock: values.stock,
                category: values.category,
                supplier: values.supplier,
                supplierPriceOutOfDate: values.supplierPriceOutOfDate,
                description: values.description,
                // Для примера: кладём в photos имя файла (при реальной интеграции доработайте загрузку)
                photos: photo ? [photo.name] : []
            };

            // Запрос на бэкенд
            const response = await axios.post(`${API_URL}/products`, payload);
            if (response.data?.success) {
                toast.success("Product created successfully!");
            } else {
                toast.error(response.data?.message || "Could not create product");
            }

            resetForm();
            onClose();
        } catch (err) {
            console.error("Error creating product:", err);
            toast.error("Failed to create product.");
        }
    };

    // Инициализация formik
    const {
        handleSubmit,
        values,
        handleChange,
        touched,
        errors,
        resetForm
    } = useFormik({
        initialValues: {
            MPN: item?.MPN ?? "",
            SKU: item?.SKU ?? "",
            brand: item?.brand ?? "",
            name: item?.name ?? "",
            stock: item?.stock ?? "",
            category: item?.category ?? "",
            supplier: item?.supplier ?? "",
            supplierPriceOutOfDate: item?.supplierPriceOutOfDate ?? "",
            description: item?.description ?? ""
        },
        enableReinitialize: true,
        onSubmit
    });

    const onFileUpload = (event) => {
        setPhoto(event.target.files[0] || null);
    };

    const onRemovePhoto = (event) => {
        event.stopPropagation();
        setPhoto(null);
    };

    return (
        <Dialog isOpen={isOpen} onClose={onClose}>
            <DialogTitle title="Add new item" />

            <DialogForm formId="ebay-product-form" onSubmit={handleSubmit}>
                <InputsGroupsWrapper>
                    {/* Первая «колонка» с короткими полями */}
                    <InputsGroup>
                        {/* Title (переименовали placeholder, поле по-прежнему name) */}
                        <InputField
                            fullWidth
                            placeholder="Title"
                            name="name"
                            value={values.name}
                            onChange={handleChange}
                            error={!!errors.name}
                            helperText={touched.name && errors.name}
                        />

                        {/* SKU */}
                        <InputField
                            fullWidth
                            placeholder="SKU"
                            name="SKU"
                            value={values.SKU}
                            onChange={handleChange}
                            error={!!errors.SKU}
                            helperText={touched.SKU && errors.SKU}
                        />

                        {/* Stock */}
                        <Select
                            name="stock"
                            placeholder="Stock"
                            value={values.stock}
                            onChange={handleChange}
                            error={touched.stock && Boolean(errors.stock)}
                            helperText={touched.stock && errors.stock}
                        >
                            {stockOptions.map((opt) => (
                                <MenuItem key={opt} value={opt}>
                                    {opt}
                                </MenuItem>
                            ))}
                        </Select>

                        {/* Category */}
                        <InputField
                            fullWidth
                            placeholder="Category"
                            name="category"
                            value={values.category}
                            onChange={handleChange}
                            error={!!errors.category}
                            helperText={touched.category && errors.category}
                        />

                        {/* MPN */}
                        <InputField
                            fullWidth
                            placeholder="MPN"
                            name="MPN"
                            value={values.MPN}
                            onChange={handleChange}
                            error={!!errors.MPN}
                            helperText={touched.MPN && errors.MPN}
                        />

                        {/* Brand */}
                        <InputField
                            fullWidth
                            placeholder="Brand"
                            name="brand"
                            value={values.brand}
                            onChange={handleChange}
                            error={!!errors.brand}
                            helperText={touched.brand && errors.brand}
                        />

                        {/* Supplier */}
                        <InputField
                            fullWidth
                            placeholder="Supplier"
                            name="supplier"
                            value={values.supplier}
                            onChange={handleChange}
                            error={!!errors.supplier}
                            helperText={touched.supplier && errors.supplier}
                        />

                        {/* Supplier Price Out of Date */}
                        <InputField
                            fullWidth
                            placeholder="Supplier Price Out of Date"
                            name="supplierPriceOutOfDate"
                            value={values.supplierPriceOutOfDate}
                            onChange={handleChange}
                            error={!!errors.supplierPriceOutOfDate}
                            helperText={
                                touched.supplierPriceOutOfDate &&
                                errors.supplierPriceOutOfDate
                            }
                        />
                    </InputsGroup>

                    {/* Вторая «колонка»: Описание на всю ширину + блок с фото */}
                    <InputsGroup>
                        {/* Description (multiline) */}
                        <InputField
                            fullWidth
                            multiline
                            minRows={5}
                            placeholder="Description"
                            name="description"
                            value={values.description}
                            onChange={handleChange}
                            error={!!errors.description}
                            helperText={touched.description && errors.description}
                        />

                        {/* Photo upload */}
                        <FileField>
                            {!photo && (
                                <IconButton component="label">
                                    <LuPaperclip />
                                    <HiddenInput
                                        accept="image/*"
                                        id="image"
                                        onChange={onFileUpload}
                                        disabled={!!photo}
                                    />
                                </IconButton>
                            )}
                            {photo ? (
                                <FileName variant="body1">{photo.name}</FileName>
                            ) : (
                                "Add photo"
                            )}
                            {photo && (
                                <IconButton className="clear" onClick={onRemovePhoto}>
                                    <LuX />
                                </IconButton>
                            )}
                        </FileField>
                    </InputsGroup>
                </InputsGroupsWrapper>
            </DialogForm>

            <DialogActions>
                <FormButton
                    type="button"
                    color="secondary"
                    onClick={() => {
                        resetForm();
                        onClose();
                    }}
                >
                    Cancel
                </FormButton>
                <FormButton formId="ebay-product-form">
                    Add
                </FormButton>
            </DialogActions>
        </Dialog>
    );
}

ProductsDialog.propTypes = {
    item: PropTypes.object,
    isOpen: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
};
