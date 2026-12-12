import PropTypes from 'prop-types';
import Line from 'shared/components/common/Line';
import { CustomMenu, GridMenuItem, MenuItemText } from './SortList.styled';
import { useNavigate } from '@tanstack/react-router';

export default function GridRowMenu({ onClose, anchorEl, novelty }) {
  const navigate = useNavigate();

  const handleSort = (type) => {
    navigate({
    search: prev => ({ ...prev, page: 1, sort: type }),
    });
    onClose();
  };
  
  return (
    <CustomMenu
      open={Boolean(anchorEl)}
      anchorEl={anchorEl}
      onClose={onClose}
      elevation={0}
      anchorOrigin={{
        horizontal: 'left',
        vertical: 'bottom',
      }}
      transformOrigin={{
        horizontal: 'left',
        vertical: 'top',
      }}
    >
        <GridMenuItem onClick={() => handleSort('newest')}>
            <MenuItemText>new to old</MenuItemText>
          </GridMenuItem>
          <Line color='main' />
          <GridMenuItem onClick={() => handleSort('oldest')}>
            <MenuItemText>old to new</MenuItemText>
        </GridMenuItem>
    </CustomMenu>
  );
}

GridRowMenu.propTypes = {
  onClose: PropTypes.func.isRequired,
  anchorEl: PropTypes.any,
  novelty: PropTypes.bool,
};