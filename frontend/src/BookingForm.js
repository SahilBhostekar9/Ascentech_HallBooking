import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createBooking, getBooking, updateBooking } from './api';

const BookingForm = () => {
    const [formData, setFormData] = useState({
        mobile: '', hall_name: '', applicant_name: '', email: '',
        purpose_of_use: '', rent: 0, additional_charges: 0, total_amount: 0,
        remark: '', receipt_no: '', receipt_date: ''
    });
    
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        if (id) {
            loadBooking();
        }
    }, [id]);

    // Auto-calculate total
    useEffect(() => {
        const total = parseFloat(formData.rent || 0) + parseFloat(formData.additional_charges || 0);
        setFormData(prev => ({ ...prev, total_amount: total }));
    }, [formData.rent, formData.additional_charges]);

    const loadBooking = async () => {
        const result = await getBooking(id);
        setFormData(result.data);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (id) {
                await updateBooking(id, formData);
            } else {
                await createBooking(formData);
            }
            navigate('/');
        } catch (error) {
            console.error("Error saving booking", error);
            alert("Error saving booking. Check console.");
        }
    };

    return (
        <div className="container mt-4">
            <h3 className="mb-4">{id ? 'Edit Booking' : 'Add New Booking'}</h3>
            <form onSubmit={handleSubmit} className="border p-4 shadow-sm">
                <div className="row">
                    <div className="col-md-6 mb-3">
                        <label>Mobile No *</label>
                        <input name="mobile" className="form-control" value={formData.mobile} onChange={handleChange} required />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>Hall Name *</label>
                        <select name="hall_name" className="form-control" value={formData.hall_name} onChange={handleChange} required>
                            <option value="">-- Select Option --</option>
                            <option value="Budhavihar">Budhavihar</option>
                            <option value="Nagarbhavan">Nagarbhavan</option>
                            <option value="Padmabhusan">Padmabhusan</option>
                        </select>
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>Applicant Name *</label>
                        <input name="applicant_name" className="form-control" value={formData.applicant_name} onChange={handleChange} required />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>Email *</label>
                        <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} required />
                    </div>
                    <div className="col-md-12 mb-3">
                        <label>Purpose Of Use *</label>
                        <input name="purpose_of_use" className="form-control" value={formData.purpose_of_use} onChange={handleChange} required />
                    </div>
                    <div className="col-md-4 mb-3">
                        <label>Rent *</label>
                        <input type="number" name="rent" className="form-control" value={formData.rent} onChange={handleChange} required />
                    </div>
                    <div className="col-md-4 mb-3">
                        <label>Additional Charges</label>
                        <input type="number" name="additional_charges" className="form-control" value={formData.additional_charges} onChange={handleChange} />
                    </div>
                    <div className="col-md-4 mb-3">
                        <label>Total</label>
                        <input type="number" className="form-control" value={formData.total_amount} readOnly />
                    </div>
                    <div className="col-md-12 mb-3">
                        <label>Remark *</label>
                        <textarea name="remark" className="form-control" value={formData.remark} onChange={handleChange} required />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>Receipt No *</label>
                        <input name="receipt_no" className="form-control" value={formData.receipt_no} onChange={handleChange} required />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>Receipt Date *</label>
                        <input type="date" name="receipt_date" className="form-control" value={formData.receipt_date} onChange={handleChange} required />
                    </div>
                </div>
                <button type="submit" className="btn btn-primary mr-2">Submit</button>
                <button type="button" onClick={() => navigate('/')} className="btn btn-secondary" style={{marginLeft: '10px'}}>Back</button>
            </form>
        </div>
    );
};

export default BookingForm;