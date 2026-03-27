/**
 * Admin Barbers Page
 * 
 * Manage barbers with:
 * - List all barbers
 * - Add new barber
 * - Edit barber
 * - Delete barber
 * - Toggle active status
 */

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Plus, 
  Edit2, 
  Trash2, 
  ToggleLeft, 
  ToggleRight,
  Search,
  Save,
  Star,
  Award
} from 'lucide-react'
import AdminLayout from '../../components/admin/AdminLayout'
import DataTable from '../../components/admin/DataTable'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import Modal from '../../components/common/Modal'
import useAdmin from '../../hooks/useAdmin'

/**
 * Admin Barbers Page Component
 */
const AdminBarbers = () => {
  const { 
    barbers, 
    addBarber, 
    updateBarber, 
    deleteBarber, 
    toggleBarberActive 
  } = useAdmin()

  const [searchQuery, setSearchQuery] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingBarber, setEditingBarber] = useState(null)
  const [deleteConfirm, setDeleteConfirm] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    specialty: '',
    experience: '',
    bio: '',
    image: '',
  })

  // Filter barbers
  const filteredBarbers = barbers.filter(barber =>
    barber.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    barber.specialty.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Handle form change
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  // Open add modal
  const handleAdd = () => {
    setEditingBarber(null)
    setFormData({
      name: '',
      specialty: '',
      experience: '',
      bio: '',
      image: '',
    })
    setShowModal(true)
  }

  // Open edit modal
  const handleEdit = (barber) => {
    setEditingBarber(barber)
    setFormData({
      name: barber.name,
      specialty: barber.specialty,
      experience: barber.experience.toString(),
      bio: barber.bio,
      image: barber.image,
    })
    setShowModal(true)
  }

  // Save barber
  const handleSave = () => {
    const barberData = {
      name: formData.name,
      specialty: formData.specialty,
      experience: parseInt(formData.experience),
      bio: formData.bio,
      image: formData.image || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      workingDays: [1, 2, 3, 4, 5, 6],
      workingHours: { start: '09:00', end: '19:00' },
    }

    if (editingBarber) {
      updateBarber(editingBarber.id, barberData)
    } else {
      addBarber(barberData)
    }

    setShowModal(false)
  }

  // Delete barber
  const handleDelete = () => {
    if (deleteConfirm) {
      deleteBarber(deleteConfirm.id)
      setDeleteConfirm(null)
    }
  }

  // Table columns
  const columns = [
    {
      header: 'Barber',
      render: (row) => (
        <div className="flex items-center gap-3">
          <img 
            src={row.image} 
            alt={row.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <p className="font-medium text-white">{row.name}</p>
            <p className="text-xs text-primary-400">{row.specialty}</p>
          </div>
        </div>
      ),
    },
    {
      header: 'Experience',
      render: (row) => (
        <div className="flex items-center gap-2 text-dark-300">
          <Award size={16} />
          <span>{row.experience} years</span>
        </div>
      ),
    },
    {
      header: 'Rating',
      render: (row) => (
        <div className="flex items-center gap-1">
          <Star size={16} className="text-primary-500 fill-primary-500" />
          <span className="text-white font-medium">{row.rating}</span>
          <span className="text-dark-500">({row.reviews})</span>
        </div>
      ),
    },
    {
      header: 'Status',
      render: (row) => (
        <motion.button
          className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm ${
            row.active 
              ? 'bg-green-500/20 text-green-400' 
              : 'bg-red-500/20 text-red-400'
          }`}
          onClick={(e) => {
            e.stopPropagation()
            toggleBarberActive(row.id)
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {row.active ? <ToggleRight size={16} /> : <ToggleLeft size={16} />}
          {row.active ? 'Active' : 'Inactive'}
        </motion.button>
      ),
    },
    {
      header: 'Actions',
      render: (row) => (
        <div className="flex items-center gap-2">
          <motion.button
            className="p-2 rounded-lg bg-white/5 text-dark-400 hover:text-white hover:bg-white/10"
            onClick={(e) => {
              e.stopPropagation()
              handleEdit(row)
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Edit2 size={16} />
          </motion.button>
          <motion.button
            className="p-2 rounded-lg bg-white/5 text-red-400 hover:bg-red-500/20"
            onClick={(e) => {
              e.stopPropagation()
              setDeleteConfirm(row)
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Trash2 size={16} />
          </motion.button>
        </div>
      ),
    },
  ]

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Manage Barbers</h1>
            <p className="text-dark-400">Add, edit, or remove barbers</p>
          </div>
          <Button variant="primary" onClick={handleAdd} icon={<Plus size={18} />}>
            Add Barber
          </Button>
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" size={20} />
          <input
            type="text"
            placeholder="Search barbers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-glass pl-12 w-full"
          />
        </div>

        {/* Barbers Table */}
        <DataTable
          columns={columns}
          data={filteredBarbers}
          emptyMessage="No barbers found"
        />
      </div>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingBarber ? 'Edit Barber' : 'Add New Barber'}
      >
        <div className="space-y-4">
          <Input
            label="Full Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g., Marcus Johnson"
          />
          <Input
            label="Specialty"
            name="specialty"
            value={formData.specialty}
            onChange={handleChange}
            placeholder="e.g., Fade Specialist"
          />
          <Input
            label="Years of Experience"
            name="experience"
            type="number"
            value={formData.experience}
            onChange={handleChange}
            placeholder="5"
            icon={<Award size={18} />}
          />
          <Input
            label="Bio"
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            placeholder="Brief description about the barber"
          />
          <Input
            label="Image URL"
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="https://..."
          />
          <div className="flex gap-3 pt-4">
            <Button variant="ghost" fullWidth onClick={() => setShowModal(false)}>
              Cancel
            </Button>
            <Button 
              variant="primary" 
              fullWidth 
              onClick={handleSave}
              icon={<Save size={18} />}
              disabled={!formData.name || !formData.specialty || !formData.experience}
            >
              {editingBarber ? 'Update' : 'Add'} Barber
            </Button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Delete Barber"
        size="sm"
      >
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-4">
            <Trash2 size={32} className="text-red-400" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">
            Delete "{deleteConfirm?.name}"?
          </h3>
          <p className="text-dark-400 mb-6">
            This action cannot be undone.
          </p>
          <div className="flex gap-3">
            <Button variant="ghost" fullWidth onClick={() => setDeleteConfirm(null)}>
              Cancel
            </Button>
            <Button variant="danger" fullWidth onClick={handleDelete}>
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </AdminLayout>
  )
}

export default AdminBarbers
