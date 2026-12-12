import { StyledCheckbox } from './Checkbox.styled';
import PropTypes from 'prop-types';
import { LuCheckSquare, LuMinusSquare, LuSquare } from 'react-icons/lu';

export default function CustomCheckbox({
  name,
  value,
  checked,
  onChange,
  defaultChecked,
  indeterminate,
  inputProps,
  disabled,
  size = 'm'
}) {
  return (
    <StyledCheckbox
      name={name}
      value={value}
      checked={checked}
      onChange={onChange}
      color="success"
      defaultChecked={defaultChecked}
      indeterminate={indeterminate}
      checkedIcon={<LuCheckSquare />}
      inputProps={inputProps}
      disabled={disabled}
      indeterminateIcon={<LuMinusSquare />}
      icon={<LuSquare />}
      size={size}
    />
  );
}

CustomCheckbox.propTypes = {
  name: PropTypes.string,
  value: PropTypes.bool,
  checked: PropTypes.bool,
  onChange: PropTypes.func,
  defaultChecked: PropTypes.bool,
  indeterminate: PropTypes.bool,
  inputProps: PropTypes.object,
  disabled: PropTypes.bool,
  size: PropTypes.string,
};