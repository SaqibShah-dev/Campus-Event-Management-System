// src/admin/EventManagement.jsx
// (This file is correct as you provided)
import React, { useState, useEffect } from 'react';
import { DataGrid, GridActionsCellItem } from '@mui/x-data-grid';
import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { getEvents, approveEvent, deleteEvent } from '../admin/Admin.js';

const EventManagement = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const response = await getEvents();
      const formattedEvents = response.data.map(event => ({
        id: event._id,
        title: event.title,
        submitter: event.submitterId.username,
        status: event.status,
        createdAt: new Date(event.createdAt).toLocaleDateString(),
      }));
      setEvents(formattedEvents);
    } catch (error) {
      console.error("Failed to fetch events", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleApprove = async (id) => {
    await approveEvent(id);
    fetchEvents();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      await deleteEvent(id);
      fetchEvents();
    }
  };

  const columns = [
    { field: 'title', headerName: 'Event Title', width: 300 },
    { field: 'submitter', headerName: 'Submitter', width: 200 },
    { field: 'status', headerName: 'Status', width: 150 },
    { field: 'createdAt', headerName: 'Created On', width: 150 },
    {
      field: 'actions',
      type: 'actions',
      headerName: 'Actions',
      width: 150,
      getActions: (params) => [
        <GridActionsCellItem
          icon={<CheckCircleIcon color="success" />}
          label="Approve"
          onClick={() => handleApprove(params.id)}
          disabled={params.row.status === 'approved'}
        />,
        <GridActionsCellItem
          icon={<DeleteIcon color="error" />}
          label="Delete"
          onClick={() => handleDelete(params.id)}
        />,
      ],
    },
  ];

  return (
    <div style={{ height: 600, width: '100%' }}>
      <DataGrid
        rows={events}
        columns={columns}
        pageSize={10}
        rowsPerPageOptions={[10]}
        loading={loading}
        disableSelectionOnClick
      />
    </div>
  );
};

export default EventManagement;