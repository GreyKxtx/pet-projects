import PropTypes from 'prop-types';
import { Table, TableData, TableInfo, TableText, TableTitle } from "./CategoriesTable.styled";

export default function CategoriesTable({ data, addedLast24Hours }) {
    // Если количество (quantity) отсутствует, fallback к productCount
    const sortedData = data.sort((a, b) => (b.quantity || b.productCount) - (a.quantity || a.productCount));

    return (
        <Table>
            <TableTitle>
                <span>Category</span>
                <span>Quantity</span>
            </TableTitle>
            <TableData>
                {sortedData?.map((item, index) => (
                    <TableInfo key={item.categoryName || index}> {/* Используем categoryName или индекс */}
                        <TableText>
                            {item?.categoryName}
                        </TableText>
                        {addedLast24Hours ? (
                            <TableText addedLast24Hours={addedLast24Hours}>
                                +{item?.addedLast24Hours || 0} {/* Показать добавленное количество или 0 */}
                            </TableText>
                        ) : (
                            <TableText>
                                {item?.quantity || item?.productCount} {/* Показываем количество или productCount */}
                            </TableText>
                        )}
                    </TableInfo>
                ))}
            </TableData>
        </Table>
    );
}

CategoriesTable.propTypes = {
    data: PropTypes.array.isRequired, // Указываем, что массив обязателен
    addedLast24Hours: PropTypes.bool,
};

