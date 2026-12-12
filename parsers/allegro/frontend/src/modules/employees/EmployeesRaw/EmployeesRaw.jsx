import PropTypes from 'prop-types';
import { Raw } from "./EmployeesRaw.styled";

export default function EmployeesRaw({ children }) {
    return (
        <Raw>
            {children}
        </Raw>
    )
};

EmployeesRaw.propTypes = {
    children: PropTypes.any,
}