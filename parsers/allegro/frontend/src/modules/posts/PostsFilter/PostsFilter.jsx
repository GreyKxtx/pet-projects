import PropTypes from 'prop-types';
import {
    StyledList,
    FilterGroupTitle,
    Item,
    ButtonWrapper,
    ExpandButton,
    FilterGroupList,
    FilterWrapper,
    PriceWrapper,
    Price,
    PriceRange,
    FilterButton,
} from './PostsFilter.styled';

import { useEffect, useState } from 'react';
import { useSearch, useNavigate } from '@tanstack/react-router';
import Checkbox from 'shared/components/common/Checkbox';

export default function FilterList({ filters, anchorEl, onClose, minPrice = 0, maxPrice = 7000 }) {
    const params = useSearch({ strict: false });
    const navigate = useNavigate();
    const [selectedFilters, setSelectedFilters] = useState(params);
    const [expandedGroups, setExpandedGroup] = useState([]);

    useEffect(() => {
    setSelectedFilters(prevState => ({
        ...prevState,
        minPrice: minPrice,
        maxPrice: maxPrice,
    }))
    }, [minPrice, maxPrice])

    const handleClickItem = (group, optionId) => {
        setSelectedFilters(prevState => {
        const groupOptions = prevState[group] || [];
        if (groupOptions.includes(optionId)) {
            return {
            ...prevState,
            [group]: groupOptions.filter(item => item !== optionId),
            };
        } else {
            return {
            ...prevState,
            [group]: [...groupOptions, optionId],
            };
        }
        });
    };

    const handleApplyFilters = () => {
        navigate({
        search: prev => ({ ...prev, ...selectedFilters, page: 1 }),
        });
        onClose();
    };

    const resetFilters = () => {
        return filters.map(filter => setSelectedFilters(
            prevState => {
                const groupOptions = prevState[filter.key] || [];
                if (groupOptions.length > 0) {
                    return {
                        ...prevState,
                        minPrice: minPrice,
                        maxPrice: maxPrice,
                        [filter.key]: [],
                    }
                } else return {
                    ...prevState,
                    minPrice: minPrice,
                    maxPrice: maxPrice,
                };
            }
        ));
    };
    
    const isGroupExpanded = groupName => {
        return expandedGroups.includes(groupName);
    };

    const onExpand = groupName => {
        if (isGroupExpanded(groupName)) {
            const collapseGroup = expandedGroups.filter(group => group !== groupName)
            setExpandedGroup(collapseGroup)
        } else {
            setExpandedGroup([...expandedGroups, groupName])
        };
    };

    const handleChangePrice = (event, values) => {
        setSelectedFilters(prevState => ({
            ...prevState,
            minPrice: values[0],
            maxPrice: values[1],
        }));
    };

    const isItemChecked = (filter, option) => {
        return selectedFilters[filter]?.includes(option)
    };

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
            {filters?.map(filter => (
                <FilterWrapper key={filter.key}>
                <FilterGroupTitle variant='subtitle1'>{filter.name}</FilterGroupTitle>
                    <FilterGroupList expanded={isGroupExpanded(filter.key)}>
                        {filter?.options?.map(option => (
                            <Item
                                key={option._id}
                                checked={isItemChecked(filter.key, option._id) ?? false}
                                value={isItemChecked(filter.key, option._id) ?? false}
                                onChange={() => handleClickItem(filter.key, option._id)}
                                control={
                                    <Checkbox
                                        size='s'
                                    />}
                                label={option.name}
                            />
                        ))}
                    </FilterGroupList>
                    {filter?.options?.length > 5 &&
                        <ExpandButton onClick={() => onExpand(filter.key)}>
                            {isGroupExpanded(filter.key) ? <>less</> : <>{filter?.options?.length - 5} more</>}
                        </ExpandButton>
                    }
                </FilterWrapper>
            ))}
            <PriceWrapper>
                <FilterGroupTitle variant='subtitle1'>Price</FilterGroupTitle>
                <Price
                    min={minPrice}
                    max={maxPrice}
                    value={[selectedFilters.minPrice, selectedFilters.maxPrice]}
                    valueLabelDisplay="auto" onChange={handleChangePrice}
                />
                <PriceRange>
                    <span>{minPrice}</span>
                    <span>{maxPrice}</span>
                </PriceRange>
            </PriceWrapper>
            <ButtonWrapper>
                <FilterButton color='secondary' onClick={resetFilters}>
                    Clear all
                </FilterButton>
                <FilterButton onClick={handleApplyFilters}>
                    Apply
                </FilterButton>
            </ButtonWrapper>
        </StyledList>
    );
}

FilterList.propTypes = {
    filters: PropTypes.array,
    onClose: PropTypes.func.isRequired,
    anchorEl: PropTypes.any,
    price: PropTypes.bool,
};
