import EmployeesRaw from "modules/employees/EmployeesRaw";
import { LuPlus } from "react-icons/lu";
import EditButton from "shared/components/buttons/MoreButton";
import MainButton from "shared/components/buttons/MainButton";
import PageInfoBox from "shared/components/common/PageInfoBox";
import PageTitle from "shared/components/common/PageTitle";
import EmployeeCard from "shared/components/employees/EmployeeCard";
import employees from "shared/utils/fakeData/employees";
import GridRowMenu from "shared/components/grid/GridRowMenu";
import { useState } from "react";
import EmployeesDialog from "modules/employees/EmployeesDialog";
import AlertDialog from "shared/components/dialog/AlertDialog";

export default function EmployeesPage() {
    const [isOpenEditDialog, setIsOpenEditDialog] = useState(false);
    const [itemId, setItemId] = useState(null);
    const [anchor, setAnchor] = useState(null);
    const [itemName, setItemName] = useState(null);
    const [isOpenDeleteAlert, setIsOpenDeleteAlert] = useState(false);

    const onEditDialog = id => {
        setAnchor(null);
        setItemId(id);
        setIsOpenEditDialog(!isOpenEditDialog);
    };

    const onDeleteAlertToggle = (id, name) => {
        setAnchor(null);
        setItemId(id);
        setItemName(name);
        setIsOpenDeleteAlert(!isOpenDeleteAlert);
    };

    return (
        <>
            <PageTitle title='Employees' />
            <MainButton onClick={() => onEditDialog(null)}>
                <LuPlus />
                Add new employee
            </MainButton>
            <PageInfoBox marginTop={36}>
                {employees.map(employee => 
                    <EmployeesRaw key={employee._id}>
                        <EmployeeCard name={employee.fullName} email={employee.email} avatar={employee.avatar} />
                        <EditButton
                            onClick={event => {
                                setItemId(employee._id)
                                setAnchor(event.currentTarget)
                                setItemName(employee.fullName)
                            }}
                        />
                    </EmployeesRaw>
                )}
            </PageInfoBox>
            {anchor && (
                <GridRowMenu
                    anchorEl={anchor}
                    onClose={() => setAnchor(null)}
                    onDelete={() => onDeleteAlertToggle(itemId, itemName)}
                    onEdit={() => onEditDialog(itemId)}
                />
            )}
            {isOpenEditDialog && (
                <EmployeesDialog
                    isOpen={isOpenEditDialog}
                    onClose={() => onEditDialog(null)}
                />
            )}
            {isOpenDeleteAlert && (
                <AlertDialog
                    open={isOpenDeleteAlert}
                    onClose={onDeleteAlertToggle}
                    handleYes={() => { console.log('delete'); onDeleteAlertToggle(null) }}
                    title="Delete employee?"
                    name={itemName}
                />
            )}
        </>
    )
}