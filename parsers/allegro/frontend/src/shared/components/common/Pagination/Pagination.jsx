import { useNavigate } from '@tanstack/react-router';
import PropTypes from 'prop-types';
import {
  CustomTablePagination,
  FlexWrapper,
  PageButton,
  Wrapper,
} from './Pagination.styled';

export default function Pagination({
  count = 1,
  currentPage = 1,
  limit = 24,
  margin = false,
}) {
  const navigate = useNavigate();

  const handleChangePage = (_, newPage) =>
    navigate({
      search: prev => ({ ...prev, page: prev.page + 1 }),
    });

  const handleChangeRowsPerPage = event =>
    navigate({
      search: prev => ({ ...prev, page: 1, limit: event.target.value }),
    });

  const handlePrev = () =>
    navigate({
      search: prev => ({ ...prev, page: prev.page - 1 }),
    });

  const handleNext = () =>
    navigate({
      search: prev => ({ ...prev, page: prev.page + 1 }),
    });

  const lastPage = parseInt(count / limit) + 1;

  return (
    <Wrapper margin={margin}>
      <FlexWrapper>
        <PageButton onClick={handlePrev} disabled={parseInt(currentPage) === 1}>
          Prev
        </PageButton>
        page {currentPage} of {lastPage}
        <PageButton
          onClick={handleNext}
          disabled={parseInt(currentPage) === lastPage}
        >
          Next
        </PageButton>
      </FlexWrapper>
      <CustomTablePagination
        rowsPerPageOptions={[12, 24, 48, 60]}
        component="div"
        showFirstButton={false}
        showLastButton={false}
        count={count}
        page={parseInt(currentPage) - 1}
        onPageChange={handleChangePage}
        rowsPerPage={parseInt(limit)}
        labelRowsPerPage='Items per page:'
        onRowsPerPageChange={handleChangeRowsPerPage}
        labelDisplayedRows={() => ''}
        slotProps={{
          actions: {
            nextButton: {
              style: {
                display: 'none',
              }
            },
            previousButton: {
              style: {
                display: 'none',
              }
            }
          },
          select: {
            value: limit,
          }
        }}
      />
    </Wrapper>
  );
}

Pagination.propTypes = {
  count: PropTypes.number,
  currentPage: PropTypes.number,
  limit: PropTypes.number,
  margin: PropTypes.bool,
};
