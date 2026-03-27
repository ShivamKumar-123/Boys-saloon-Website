/**
 * Admin Services Page
 * 
 * Manage services with:
 * - List all services
 * - Add new service
 * - Edit service
 * - Delete service
 * - Toggle active status
 */

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Plus, 
  Edit2, 
  Trash2, 
  ToggleLeft, 
  ToggleRight,
  Search,
  X,
  Save,
  Clock,
  DollarSign
} from 'lucide-react'
import AdminLayout from '../../components/admin/AdminLayout'
import DataTable from '../../components/admin/DataTable'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import Modal from '../../components/common/Modal'
import useAdmin from '../../hooks/useAdmin'

/**
 * Admin Services Page Component
 */
const AdminServices = () => {
  const { 
    services, 
    addService, 
    updateService, 
    deleteService, 
    toggleServiceActive 
  } = useAdmin()

  const [searchQuery, setSearchQuery] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingService, setEditingService] = useState(null)
  const [deleteConfirm, setDeleteConfirm] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    duration: '',
    price: '',
    image: '',
  })

  // Filter services
  const filteredServices = services.filter(service =>
    service.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Handle form change
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  // Open add modal
  const handleAdd = () => {
    setEditingService(null)
    setFormData({
      name: '',
      description: '',
      duration: '',
      price: '',
      image: '',
    })
    setShowModal(true)
  }

  // Open edit modal
  const handleEdit = (service) => {
    setEditingService(service)
    setFormData({
      name: service.name,
      description: service.description,
      duration: service.duration.toString(),
      price: service.price.toString(),
      image: service.image,
    })
    setShowModal(true)
  }

  // Save service
  const handleSave = () => {
    const serviceData = {
      name: formData.name,
      description: formData.description,
      duration: parseInt(formData.duration),
      price: parseFloat(formData.price),
      image: formData.image || 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400',
    }

    if (editingService) {
      updateService(editingService.id, serviceData)
    } else {
      addService(serviceData)
    }

    setShowModal(false)
  }

  // Delete service
  const handleDelete = () => {
    if (deleteConfirm) {
      deleteService(deleteConfirm.id)
      setDeleteConfirm(null)
    }
  }

  // Table columns
  const columns = [
    {
      header: 'Service',
      render: (row) => (
        <div className="flex items-center gap-3">
          <img 
            src={row.image} 
            alt={row.name}
            className="w-12 h-12 rounded-lg object-cover"
          />
          <div>
            <p className="font-medium text-white">{row.name}</p>
            <p className="text-xs text-dark-500 line-clamp-1">{row.description}</p>
          </div>
        </div>
      ),
    },
    {
      header: 'Duration',
      render: (row) => (
        <div className="flex items-center gap-2 text-dark-300">
          <Clock size={16} />
          <span>{row.duration} min</span>
        </div>
      ),
    },
    {
      header: 'Price',
      render: (row) => (
        <span className="text-primary-400 font-semibold">${row.price}</span>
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
            toggleServiceActive(row.id)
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
            <h1 className="text-2xl font-bold text-white">Manage Services</h1>
            <p className="text-dark-400">Add, edit, or remove services</p>
          </div>
          <Button variant="primary" onClick={handleAdd} icon={<Plus size={18} />}>
            Add Service
          </Button>
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" size={20} />
          <input
            type="text"
            placeholder="Search services..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-glass pl-12 w-full"
          />
        </div>

        {/* Services Table */}
        <DataTable
          columns={columns}
          data={filteredServices}
          emptyMessage="No services found"
        />
      </div>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingService ? 'Edit Service' : 'Add New Service'}
      >
        <div className="space-y-4">
          <Input
            label="Service Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g., Classic Haircut"
          />
          <Input
            label="Description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Brief description of the service"
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Duration (minutes)"
              name="duration"
              type="number"
              value={formData.duration}
              onChange={handleChange}
              placeholder="30"
              icon={<Clock size={18} />}
            />
            <Input
              label="Price ($)"
              name="price"
              type="number"
              value={formData.price}
              onChange={handleChange}
              placeholder="35"
              icon={<DollarSign size={18} />}
            />
          </div>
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
              disabled={!formData.name || !formData.duration || !formData.price}
            >
              {editingService ? 'Update' : 'Add'} Service
            </Button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Delete Service"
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

export default AdminServices
