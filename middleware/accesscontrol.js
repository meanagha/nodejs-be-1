
const roles = {
  admin: ['create', 'read', 'update','delete'],
  editor: ['create', 'read', 'update'],
  user: ['read']
};


const authorize = (requiredPermissions) => {
  return (req, res, next) => {
    const userRole = req.user.role;//this is role.    
    if (!roles[userRole] || !requiredPermissions.every(perm => roles[userRole].includes(perm))) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    next();
  };
};


module.exports = { authorize }
