import React, { useState, useEffect } from 'react';
import { DataGrid, GridActionsCellItem } from '@mui/x-data-grid';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { getReports, resolveReport } from '../admin/Admin.js';

const ReportManagement = () => {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchReports = async () => {
        setLoading(true);
        try {
            const response = await getReports();
            const formattedReports = response.data.map(report => ({
                id: report._id,
                eventTitle: report.eventId.title,
                reporter: report.reporterId.username,
                reason: report.reason,
            }));
            setReports(formattedReports);
        } catch (error) {
            console.error("Failed to fetch reports", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReports();
    }, []);

    const handleResolve = async (id) => {
        await resolveReport(id);
        fetchReports();
    };

    const columns = [
        { field: 'eventTitle', headerName: 'Reported Event', width: 300 },
        { field: 'reporter', headerName: 'Reporter', width: 200 },
        { field: 'reason', headerName: 'Reason', width: 250 },
        {
            field: 'actions',
            type: 'actions',
            headerName: 'Actions',
            width: 150,
            getActions: (params) => [
                <GridActionsCellItem
                    icon={<CheckCircleIcon color="primary" />}
                    label="Resolve"
                    onClick={() => handleResolve(params.id)}
                />,
            ],
        },
    ];

    return (
        <div style={{ height: 600, width: '100%' }}>
            <DataGrid
                rows={reports}
                columns={columns}
                pageSize={10}
                rowsPerPageOptions={[10]}
                loading={loading}
                disableSelectionOnClick
            />
        </div>
    );
};

export default ReportManagement;