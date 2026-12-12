import PropTypes from 'prop-types';
import {
  SelectIcon,
  InputSelect,
  Control,
  Wrapper,
} from './Select.styled';
import { FormHelperText, InputLabel, Tooltip } from '@mui/material';

const menuStyles = {
  sx: {
    marginTop: '5px',
    maxHeight: '192px',
    borderRadius: '8px',
    padding: '12px',

    '& .MuiList-root': {
      padding: 0,
    },
    '& .MuiMenuItem-root': {
      padding: '6px 0',
      minHeight: '36px',

      '&:not(:last-child)': {
        borderBottom: '1px solid',
        borderColor: 'border.main',
      },
      '&.Mui-selected': {
        bgcolor: 'success.main',
        color: 'text.secondary',
        '&:hover': {
          bgcolor: 'success.main',
          color: 'text.secondary',
        },
      },
      '&:hover': {
        bgcolor: 'background.secondary',
        color: 'text.main',
      },
    },
  },
};

export default function Select({
  items,
  onChange,
  children,
  name,
  label,
  helperText,
  error,
  multiple,
  disabled,
  width,
  renderValue,
  displayEmpty,
  iserror,
  maxwidth,
  tooltip,
  placement,
  placeholder,
}) {
  return (
    <Wrapper label={label}>
      <Control
        fullWidth
        sx={{
          minWidth: width,
        }}
        iserror={iserror}
        disabled={disabled}
      >
        <InputLabel variant='outlined' data-shrink={false} id="label">{placeholder}</InputLabel>
        {tooltip ? (
          <Tooltip title={tooltip} placement={placement} arrow>
            <InputSelect
              renderValue={renderValue}
              displayEmpty={displayEmpty}
              disabled={disabled}
              onChange={onChange}
              multiple={multiple}
              labelId="label"
              name={name}
              label={placeholder}
              value={items}
              IconComponent={SelectIcon}
              error={error}
              maxwidth={maxwidth}
              MenuProps={{
                PaperProps: menuStyles,
              }}
            >
              {children}
            </InputSelect>
          </Tooltip>
        ) : (
          <InputSelect
            renderValue={renderValue}
            displayEmpty={displayEmpty}
            disabled={disabled}
            onChange={onChange}
            multiple={multiple}
            labelId="label"
            name={name}
            label={placeholder}
            value={items}
            IconComponent={SelectIcon}
            error={error}
            maxwidth={maxwidth}
            MenuProps={{
              PaperProps: menuStyles,
            }}
            >
            {children}
          </InputSelect>
        )}
        <FormHelperText>{helperText}</FormHelperText>
      </Control>
    </Wrapper>
  );
}

Select.propTypes = {
  placement: PropTypes.string,
  placeholder: PropTypes.string,
  tooltip: PropTypes.string,
  items: PropTypes.any,
  onChange: PropTypes.func,
  children: PropTypes.any,
  name: PropTypes.string,
  label: PropTypes.string,
  helperText: PropTypes.string,
  error: PropTypes.bool,
  iserror: PropTypes.bool,
  multiple: PropTypes.bool,
  disabled: PropTypes.bool,
  renderValue: PropTypes.func,
  menuHeight: PropTypes.number,
  displayEmpty: PropTypes.bool,
  width: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  maxwidth: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
};
