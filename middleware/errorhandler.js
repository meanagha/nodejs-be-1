const sendErrorProd = (err, res) => {
    if (err.isOperational) {
        res.status(err.statusCode).json({ status: err.status, message: err.message });
    } else {
        console.error('ERROR 💥', err); // Log actual error for debugging
        res.status(500).json({ status: 'error', message: 'Something went very wrong!' });
    }
};

module.exports = (err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.status = err.status || 'error';

    if (process.env.NODE_ENV === 'production') {
        let error = { ...err };
        error.message = err.message;
        sendErrorProd(error, res);
    } else {
        res.status(err.statusCode).json({
            status: err.status,
            message: err.message,
            stack: err.stack
        });
    }
};