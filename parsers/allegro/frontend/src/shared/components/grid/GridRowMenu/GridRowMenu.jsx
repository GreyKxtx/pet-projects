import PropTypes from 'prop-types';
import { CustomMenu, GridMenuItem, MenuItemText } from './GridRowMenu.styled';
import Line from 'shared/components/common/Line';

export default function GridRowMenu({ onClose, onEdit, onDelete, anchorEl }) {
  return (
    <CustomMenu
      open={Boolean(anchorEl)}
      anchorEl={anchorEl}
      onClose={onClose}
      elevation={0}
      anchorOrigin={{
        horizontal: 'right',
        vertical: 'bottom',
      }}
      transformOrigin={{
        horizontal: 'right',
        vertical: 'top',
      }}
    >
        <GridMenuItem onClick={onEdit}>
            <MenuItemText>Edit</MenuItemText>
          </GridMenuItem>
          <Line color='main' />
          <GridMenuItem onClick={onDelete}>
            <MenuItemText>Delete</MenuItemText>
        </GridMenuItem>
    </CustomMenu>
  );
}

GridRowMenu.propTypes = {
    onClose: PropTypes.func.isRequired,
    onEdit: PropTypes.func.isRequired,
    onDelete: PropTypes.func.isRequired,
    anchorEl: PropTypes.any,
};