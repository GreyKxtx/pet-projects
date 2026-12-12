// src/shared/components/grid/DataGrid/MainDataGrid.jsx

import PropTypes from 'prop-types';
import { Grid, GridWrapper, LabelWrapper } from "./MainDataGrid.styled.jsx"; // Убедитесь, что расширение верное
import 'react-data-grid/lib/styles.css';
import InfoBoxTitle from '../../common/InfoBoxTitle';

export default function MainDataGrid({
                                         scrollable = false,
                                         columns,
                                         rows,
                                         isFetching,
                                         background,
                                         onCellClick,
                                         gridRef,
                                         footer,
                                         summaryRowHeight,
                                         rowHeight = 48,
                                         renderRow,
                                         onRowsChange,
                                         noActions,
                                         label,
                                         marginTop = 0,
                                         className
                                     }) {
    return (
        <GridWrapper marginTop={marginTop} scrollable={scrollable} className={className}>
            {label && (
                <LabelWrapper>
                    <InfoBoxTitle>{label}</InfoBoxTitle>
                </LabelWrapper>
            )}
            <Grid
                scrollable={scrollable}
                className="rdg-light"
                ref={gridRef}
                columns={columns}
                rows={rows}
                rowHeight={rowHeight}
                onCellClick={onCellClick}
                headerRowHeight={56}
                onRowsChange={onRowsChange}
                label={label}
                renderers={{
                    noRowsFallback: isFetching ? (
                        <div className="no-rows-text" style={{ gridColumn: '1/-1' }}>
                            Loading...
                        </div>
                    ) : (
                        <div className="no-rows-text" style={{ gridColumn: '1/-1' }}>
                            No data
                        </div>
                    ),
                    renderRow,
                }}
                background={background}
                bottomSummaryRows={footer}
                summaryRowHeight={summaryRowHeight}
                noActions={noActions}
            />
        </GridWrapper>
    );
}

MainDataGrid.propTypes = {
    columns: PropTypes.array.isRequired,
    rows: PropTypes.array.isRequired,
    isFetching: PropTypes.bool,
    background: PropTypes.bool,
    noActions: PropTypes.bool,
    onCellClick: PropTypes.func,
    headerRowHeight: PropTypes.number,
    gridRef: PropTypes.object,
    footer: PropTypes.array,
    summaryRowHeight: PropTypes.number,
    rowHeight: PropTypes.number,
    renderRow: PropTypes.func,
    onRowsChange: PropTypes.func,
    label: PropTypes.string,
    marginTop: PropTypes.number,
    scrollable: PropTypes.bool,
    className: PropTypes.string,
};
