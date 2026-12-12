import PropTypes from 'prop-types';
import {
  Confirmation,
} from './AlertDialog.styled';
import FormButton from 'shared/components/buttons/FormButton';
import Dialog from '../Dialog';
import DialogTitle from '../DialogTitle';
import DialogActions from '../DialogActions';

export default function AlertDialog({
                                      open,
                                      onClose,
                                      handleYes,
                                      title,
                                      name
                                    }) {
  return (
      <Dialog
          isOpen={open}
          onClose={onClose}
      >
        <DialogTitle
            title={title}
            onClose={onClose}
            description='Are you sure you want to complete the delete process?'
        />
        {name && (
            <Confirmation>
              Delete <span className='name'>{name}</span>
            </Confirmation>
        )}
        <DialogActions>
          <FormButton
              color="secondary"
              title='Cancel'
              onClick={onClose}
              type="button"
          >
            Cancel
          </FormButton>
          <FormButton
              title='Delete'
              color="error"
              onClick={() => {
                handleYes(); // вызывает axios.delete(...) из родителя
              }}
          >
            Delete
          </FormButton>
        </DialogActions>
      </Dialog>
  );
}

AlertDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  handleYes: PropTypes.func.isRequired,
  title: PropTypes.string,
  name: PropTypes.string,
};
