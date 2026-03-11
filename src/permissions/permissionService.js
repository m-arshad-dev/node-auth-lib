const rolePermissions = {
  admin: ["create", "read", "update", "delete"],
  moderator: ["read", "update"],
  user: ["read"]
};

const hasPermission = (role, permission) => {
  return rolePermissions[role]?.includes(permission);
};

module.exports = {
  hasPermission
};