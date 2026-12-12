import PropTypes from 'prop-types';
import {
    ButtonWrapper,
    FilterButton,
    InputsGroup,
    InputsGroupsWrapper,
    StyledList,
} from './ProductsFilter.styled';

import { useMemo, useState } from 'react';
import { useSearch, useNavigate } from '@tanstack/react-router';
import { useFormik } from 'formik';
import DialogForm from 'shared/components/dialog/DialogForm';
import InputField from 'shared/components/dialog/InputField';
import { MenuItem } from '@mui/material';
import { postStatus, priceStatus, stock } from 'shared/utils/constants';
import Select from 'shared/components/dialog/Select';
import { LuRotateCw, LuSearch } from 'react-icons/lu';
import Line from 'shared/components/common/Line';

export default function ProductsFilter({ anchorEl, onClose }) {
    const params = useSearch({ strict: false });
    const navigate = useNavigate();

    const onSubmit = values => {
        navigate({
            search: prev => ({ ...prev, ...values, page: 1 }),
        });
        onClose();
    };

    const formik = useFormik({
        initialValues: {
            MPN: params?.MPN ?? '',
            SKU: params?.SKU ?? '',
            brand: params?.brand ?? '',
            status: params?.status ?? '',
            stock: params?.stock ?? '',
            supplier: params?.supplier ?? '',
            price: params?.price ?? '',
        },
        enableReinitialize: true,
        onSubmit,
    });

    const {
        handleSubmit,
        values,
        handleChange,
        setFieldValue
    } = formik;

    const resetForm = () => {
        setFieldValue('MPN', '');
        setFieldValue('SKU', '');
        setFieldValue('brand', '');
        setFieldValue('status', '');
        setFieldValue('stock', '');
        setFieldValue('supplier', '');
        setFieldValue('price', '');
    };

    const stockArr = useMemo(() => Object.values(stock), []);
    const priceStatusArr = useMemo(() => Object.values(priceStatus), []);
    const postStatusArr = useMemo(() => Object.values(postStatus), []);

    return (
        <StyledList
            open={Boolean(anchorEl)}
            anchorEl={anchorEl}
            onClose={onClose}
            anchorOrigin={{
                horizontal: 'right',
                vertical: 'bottom',
            }}
            transformOrigin={{
                horizontal: 'right',
                vertical: 'top',
            }}
        >
            <DialogForm formId='filters' onSubmit={handleSubmit}>
                <InputsGroupsWrapper>
                    <InputsGroup>
                        <InputField
                            fullWidth
                            placeholder='MPN'
                            name="MPN"
                            value={values.MPN}
                            onChange={handleChange}
                        />
                        <InputField
                            fullWidth
                            placeholder='Brand'
                            name="brand"
                            value={values.brand}
                            onChange={handleChange}
                        />
                        <Select
                            name="stock"
                            placeholder='Stock'
                            items={values.stock}
                            onChange={handleChange}
                        >       
                            {stockArr?.map(stock => (
                                <MenuItem key={stock} value={stock}>
                                    {stock}
                                </MenuItem>
                            ))}
                        </Select>
                        <Select
                            name="price"
                            placeholder='Supplier Price Out of Date'
                            items={values.price}
                            onChange={handleChange}
                        >       
                            {priceStatusArr?.map(status => (
                                <MenuItem key={status} value={status}>
                                    {status}
                                </MenuItem>
                            ))}
                        </Select>
                    </InputsGroup>
                    <InputsGroup>
                        <InputField
                        fullWidth
                        placeholder='SKU'
                        name="SKU"
                        value={values.SKU}
                        onChange={handleChange}
                        />
                        <InputField
                            fullWidth
                            placeholder='Supplier'
                            name="supplier"
                            value={values.supplier}
                            onChange={handleChange}
                        />
                        <Select
                            name="status"
                            placeholder='Status'
                            items={values.status}
                            onChange={handleChange}
                        >       
                            {postStatusArr?.map(status => (
                                <MenuItem key={status} value={status}>
                                    {status}
                                </MenuItem>
                            ))}
                        </Select>
                    </InputsGroup>
                </InputsGroupsWrapper>
            </DialogForm>
            <Line color='main'/>
            <ButtonWrapper>
                <FilterButton color='secondary' onClick={resetForm}>
                    <LuRotateCw/>
                    Reset
                </FilterButton>
                <FilterButton type='submit' form='filters'>
                    <LuSearch/>
                    Search
                </FilterButton>
            </ButtonWrapper>
        </StyledList>
    );
}

ProductsFilter.propTypes = {
    filters: PropTypes.array,
    onClose: PropTypes.func.isRequired,
    anchorEl: PropTypes.any,
    price: PropTypes.bool,
};
