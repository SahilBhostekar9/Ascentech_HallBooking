import React, { useEffect, useState } from 'react';
import { getBookings, deleteBooking } from './api';
import { Link } from 'react-router-dom';

const BookingList = () => {
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        loadBookings();
    }, []);

    const loadBookings = async () => {
        const result = await getBookings();
        setBookings(result.data);
    };

    const handleDelete = async (id) => {
        if(window.confirm("Are you sure?")) {
            await deleteBooking(id);
            loadBookings();
        }
    };

    return (
        <div className="container mt-5">
            <h2 className="text-center">Hall Booking System</h2>
            <div className="text-center my-3">
                <Link to="/add" className="btn btn-primary">ADD NEW</Link>
            </div>
            <table className="table table-bordered table-striped">
                <thead className="thead-dark" style={{backgroundColor: '#003366', color: 'white'}}>
                    <tr>
                        <th>Application No</th>
                        <th>Applicant Name</th>
                        <th>Mobile</th>
                        <th>Hall</th>
                        <th>Rent</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {bookings.map((b) => (
                        <tr key={b.id}>
                            <td>{b.application_no}</td>
                            <td>{b.applicant_name}</td>
                            <td>{b.mobile}</td>
                            <td>{b.hall_name}</td>
                            <td>{b.rent}</td>
                            <td>{b.status}</td>
                            <td>
                                <Link to={`/edit/${b.id}`} className="btn btn-warning btn-sm mx-1">Edit</Link>
                                <button onClick={() => handleDelete(b.id)} className="btn btn-danger btn-sm">Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default BookingList;