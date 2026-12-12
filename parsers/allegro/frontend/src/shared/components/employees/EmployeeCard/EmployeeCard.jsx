import PropTypes from 'prop-types';
import { AvatarWrapper, EmployeeData, EmployeeEmail, EmployeeName, EmployeeWrapper } from './EmployeeCard.styled';

export default function EmployeeCard({name, email, avatar}) {
    return (
        <EmployeeWrapper>
            <AvatarWrapper>
                <img src={avatar} alt='user avatar'/>
            </AvatarWrapper>
            <EmployeeData>
                <EmployeeName variant="body1">{name}</EmployeeName>
                <EmployeeEmail variant="body1">{email}</EmployeeEmail>
            </EmployeeData>
        </EmployeeWrapper>
    )
}

EmployeeCard.propTypes = {
    name: PropTypes.string,
    email: PropTypes.string,
    avatar: PropTypes.string,
}