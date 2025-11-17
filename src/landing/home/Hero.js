import React, { useState } from 'react';

function Hero() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: ''
    });
    
    // Specific credentials for YouTube access
    const validCredentials = {
        email: 'xyz@gmail.com',
        password: '123'
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Check if entered credentials match specific ones
        if (formData.email === validCredentials.email && formData.password === validCredentials.password) {
            alert('Login successful! Welcome to StockSage. Opening YouTube...');
            
            // YouTube.com open in new tab
            window.open('https://www.youtube.com', '_blank');
            
        } else {
            alert('Invalid credentials! Use: Email: xyz@gmail.com, Password: 123');
        }
    };

    return (
        <div className='container-fluid' style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', minHeight: '100vh' }}>
            <div className='container py-5'>
                <div className='row justify-content-center align-items-center' style={{ minHeight: '90vh' }}>
                    {/* Left Side - Hero Content */}
                    <div className='col-lg-6 text-center text-lg-start text-white mb-5 mb-lg-0'>
                        <img 
                            src='media/images/landing.png' 
                            alt='StockSage Logo' 
                            className='mb-4'
                            style={{ maxWidth: '200px' }}
                        />
                        <h1 className='display-4 fw-bold mb-4'>Invest in everything</h1>
                        <p className='lead mb-4 fs-5'>
                            Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more. 
                            Start your investment journey today.
                        </p>
                        <div className='d-flex align-items-center justify-content-center justify-content-lg-start'>
                            <div className='bg-success rounded-pill p-2 px-3 me-3'>
                                <small className='text-white'>✓ Trusted by 10M+ users</small>
                            </div>
                            <div className='bg-primary rounded-pill p-2 px-3'>
                                <small className='text-white'>⭐ 4.8/5 Rating</small>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Sign Up Form */}
                    <div className='col-lg-5 col-md-8'>
                        <div className='card shadow-lg border-0' style={{ borderRadius: '20px' }}>
                            <div className='card-body p-5'>
                                <div className='text-center mb-4'>
                                    <h3 className='fw-bold text-primary'>Create Your Account</h3>
                                    <p className='text-muted'>Start investing in minutes</p>
                                </div>

                                <form onSubmit={handleSubmit}>
                                    <div className='mb-3'>
                                        <label className='form-label text-dark fw-semibold'>Full Name</label>
                                        <input
                                            type='text'
                                            className='form-control form-control-lg border-1'
                                            name='name'
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder='Enter your full name'
                                            style={{ borderRadius: '10px', borderColor: '#e0e0e0' }}
                                        />
                                    </div>

                                    <div className='mb-3'>
                                        <label className='form-label text-dark fw-semibold'>Email Address</label>
                                        <input
                                            type='email'
                                            className='form-control form-control-lg border-1'
                                            name='email'
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder='Enter your email'
                                            required
                                            style={{ borderRadius: '10px', borderColor: '#e0e0e0' }}
                                        />
                                    </div>

                                    <div className='mb-3'>
                                        <label className='form-label text-dark fw-semibold'>Phone Number</label>
                                        <input
                                            type='tel'
                                            className='form-control form-control-lg border-1'
                                            name='phone'
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder='Enter your phone number'
                                            style={{ borderRadius: '10px', borderColor: '#e0e0e0' }}
                                        />
                                    </div>

                                    <div className='mb-4'>
                                        <label className='form-label text-dark fw-semibold'>Password</label>
                                        <input
                                            type='password'
                                            className='form-control form-control-lg border-1'
                                            name='password'
                                            value={formData.password}
                                            onChange={handleChange}
                                            placeholder='Create a password'
                                            required
                                            style={{ borderRadius: '10px', borderColor: '#e0e0e0' }}
                                        />
                                    </div>

                                    <button 
                                        type='submit' 
                                        className='btn btn-primary btn-lg w-100 py-3 fw-bold fs-5 border-0'
                                        style={{ 
                                            borderRadius: '12px', 
                                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                            transition: 'all 0.3s ease'
                                        }}
                                        onMouseOver={(e) => {
                                            e.target.style.transform = 'translateY(-2px)';
                                            e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.4)';
                                        }}
                                        onMouseOut={(e) => {
                                            e.target.style.transform = 'translateY(0)';
                                            e.target.style.boxShadow = 'none';
                                        }}
                                    >
                                        Sign up for free
                                    </button>
                                </form>

                                {/* Demo Credentials */}
                                <div className='text-center mt-4 p-3 bg-light rounded' style={{ borderRadius: '10px' }}>
                                    <small className='text-muted fw-semibold'>
                                        Specific Credentials for YouTube Access:
                                    </small>
                                    <br />
                                    <small className='text-dark'>
                                        <strong>Email:</strong> xyz@gmail.com &nbsp;|&nbsp; 
                                        <strong>Password:</strong> 123
                                    </small>
                                    <br />
                                    <small className='text-success fw-bold'>
                                        ✅ These credentials will open YouTube
                                    </small>
                                </div>

                                {/* Terms */}
                                <div className='text-center mt-3'>
                                    <small className='text-muted'>
                                        By creating an account, you agree to our{' '}
                                        <a href='#' className='text-primary text-decoration-none'>Terms & Conditions</a>
                                    </small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Hero;