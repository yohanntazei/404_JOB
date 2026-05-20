// src/components/admin/user-table.jsx
const UserTable = ({ users, onToggleRole }) => (
    <div className="sql-grid-container" style={{ overflowX: 'auto' }}>
        <div className="sql-grid-header">
            <span>SELECT * FROM users_table;</span>
        </div>
        <table className="sql-table responsive-user-table">
            <thead>
                <tr>
                    <th className="col-id">id</th>
                    <th className="col-name">name</th>
                    <th className="col-email">email</th>
                    <th className="col-role">role</th>
                    <th className="col-lastlogin">registered_at</th>
                    <th className="col-actions" style={{ textAlign: 'right' }}>actions</th>
                </tr>
            </thead>
            <tbody>
                {users.map(user => (
                    <tr key={user.id}>
                        <td className="monospace col-id" style={{ color: '#FF8C00' }}>{user.id}</td>
                        <td className="col-name" style={{ fontWeight: '550' }}>{user.name}</td>
                        <td className="monospace col-email">{user.email}</td>
                        <td className="col-role">
                            <span className={`badge-role ${user.role.toLowerCase()}`}>
                                {user.role}
                            </span>
                        </td>
                        <td className="monospace col-lastlogin" style={{ opacity: 0.7 }}>{user.lastLogin}</td>
                        <td className="col-actions" style={{ textAlign: 'right' }}>
                            <div className="actions-cell">
                                <button
                                    className="btn-action-table"
                                    onClick={() => onToggleRole(user.id)}
                                >
                                    Promote/Demote
                                </button>
                            </div>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

export default UserTable;