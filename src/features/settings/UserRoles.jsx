import React, { useState, useEffect } from 'react';
import DataTable from '../../common/components/DataTable';
import Button from '../../common/components/Button';
import Badge from '../../common/components/Badge';
import Modal from '../../common/components/Modal';
import Input from '../../common/components/Input';
import { API } from '../../core/api';
import { useNotification } from '../../common/hooks/useNotification';
import { ShieldCheck, UserPlus, ShieldAlert, Key } from 'lucide-react';

const UserRoles = () => {
  const [users, setUsers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { showNotification } = useNotification();

  useEffect(() => { loadUsers(); }, []);

  const loadUsers = async () => {
    const data = await API.auth.getAllUsers();
    setUsers(data);
  };

  const columns = [
    { 
      header: 'User Name', 
      accessor: 'name',
      render: (val, row) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold">
            {val.charAt(0)}
          </div>
          <div>
            <div className="font-bold text-slate-800">{val}</div>
            <div className="text-xs text-slate-400">{row.email}</div>
          </div>
        </div>
      )
    },
    { 
      header: 'Role', 
      accessor: 'role',
      render: (role) => (
        <Badge 
          label={role.toUpperCase()} 
          variant={role === 'admin' ? 'info' : 'neutral'} 
          dot 
        />
      )
    },
    { 
      header: 'Access Level', 
      render: (_, row) => (
        <span className="text-xs text-slate-500 italic">
          {row.role === 'admin' ? 'Full System Access' : 'POS & Inventory Only'}
        </span>
      )
    },
    { 
      header: 'Actions', 
      render: (_, row) => (
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" icon={<Key size={14}/>}>Reset Pass</Button>
          <Button variant="ghost" size="sm" className="text-rose-500 hover:bg-rose-50">Remove</Button>
        </div>
      )
    }
  ];

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <ShieldCheck className="text-blue-600" /> User Roles & Permissions
          </h1>
          <p className="text-slate-500">Manage staff access levels and account security</p>
        </div>
        <Button variant="primary" icon={<UserPlus size={18}/>} onClick={() => setIsModalOpen(true)}>
          Add New User
        </Button>
      </div>

      {/* Security Tip Card */}
      <div className="mb-8 p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3">
        <ShieldAlert className="text-amber-600 shrink-0" size={20} />
        <div>
          <h4 className="text-sm font-bold text-amber-800">Security Best Practice</h4>
          <p className="text-xs text-amber-700">Only grant "Admin" access to business owners. Admins can view the Ledger and delete entire product histories.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200">
        <DataTable columns={columns} data={users} searchPlaceholder="Search users..." />
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Create Staff Account"
        size="md"
      >
        <form className="space-y-4">
          <Input label="Full Name" placeholder="e.g. Rahul Sharma" />
          <Input label="Email" type="email" placeholder="rahul@store.com" />
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700">Role</label>
            <select className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100">
              <option value="staff">Staff (Billing & Inventory)</option>
              <option value="admin">Admin (Full Access)</option>
            </select>
          </div>
          <Input label="Temporary Password" type="password" />
          <div className="pt-4 flex gap-3 justify-end">
             <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
             <Button variant="primary">Create Account</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default UserRoles;