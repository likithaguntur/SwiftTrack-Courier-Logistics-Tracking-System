
import { useEffect, useState } from 'react'
import './App.css'
import AdminLogin from './AdminLogin'
import ShipmentMap from './ShipmentMap'
const CUSTOMER_API = 'http://localhost:8080/customers'
const AGENT_API = 'http://localhost:8080/deliveryAgents'
const SHIPMENT_API = 'http://localhost:8080/shipments'
const TRACKING_HISTORY_API = 'http://localhost:8080/trackingHistory'
const PAYMENT_API = 'http://localhost:8080/payments'
const WAREHOUSE_API = 'http://localhost:8080/warehouses'
const PACKAGE_API = 'http://localhost:8080/packageEntries'

const inputStyle = {
  width: '100%',
  boxSizing: 'border-box',
  padding: '11px 12px',
  border: '1px solid #dbe2ea',
  borderRadius: '7px',
  fontSize: '14px'
}

const labelStyle = {
  display: 'block',
  marginTop: '13px',
  marginBottom: '6px',
  fontSize: '14px',
  fontWeight: '600',
  color: '#334155'
}

const cancelStyle = {
  border: '1px solid #cbd5e1',
  background: '#ffffff',
  color: '#334155',
  padding: '10px 14px',
  borderRadius: '7px',
  cursor: 'pointer'
}

const overlayStyle = {
  position: 'fixed',
  inset: 0,
  background: 'rgba(15, 23, 42, 0.55)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 1000,
  padding: '20px',
  overflowY: 'auto'
}

const modalStyle = {
  background: '#ffffff',
  width: '100%',
  maxWidth: '520px',
  maxHeight: '90vh',
  overflowY: 'auto',
  padding: '25px',
  borderRadius: '12px',
  boxShadow: '0 15px 40px rgba(0,0,0,0.2)'
}

const actionsStyle = {
  display: 'flex',
  justifyContent: 'flex-end',
  gap: '10px',
  marginTop: '20px'
}

function App() {
  const [activeMenu, setActiveMenu] = useState('Dashboard')

  // CUSTOMER STATES
  const [customers, setCustomers] = useState([])
  const [customerLoading, setCustomerLoading] = useState(false)
  const [customerError, setCustomerError] = useState('')
  const [customerSearch, setCustomerSearch] = useState('')
  const [showCustomerForm, setShowCustomerForm] = useState(false)
  const [editingCustomer, setEditingCustomer] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [customerForm, setCustomerForm] = useState({
    name: '',
    address: '',
    contact: '',
    email: ''
  })
  const [customerContactError, setCustomerContactError] = useState('')
  // DELIVERY AGENT STATES
  const [agents, setAgents] = useState([])
  const [agentLoading, setAgentLoading] = useState(false)
  const [agentError, setAgentError] = useState('')
  const [agentSearch, setAgentSearch] = useState('')
  const [showAgentForm, setShowAgentForm] = useState(false)
  const [editingAgent, setEditingAgent] = useState(null)
  const [agentForm, setAgentForm] = useState({
    name: '',
    contact: '',
    rating: '',
    availability: true,
    status: true,
    vehicleNo: ''
  })
  const [agentContactError, setAgentContactError] = useState('')

  // SHIPMENT STATES
  const [shipments, setShipments] = useState([])
  const [shipmentLoading, setShipmentLoading] = useState(false)
  const [shipmentError, setShipmentError] = useState('')
  const [shipmentSearch, setShipmentSearch] = useState('')
  const [showShipmentForm, setShowShipmentForm] = useState(false)
  const [shipmentSaving, setShipmentSaving] = useState(false)

 const emptyShipmentForm = {
  trackingNumber: '',
  source: '',
  destination: '',
  weight: '',
  shipmentDate: '',
  deliveryDate: '',
  status: 'Booked',
  customerId: '',
  agentId: '',
  packageId: '',
  warehouseId: '',
  paymentId: ''
}

  const [shipmentForm, setShipmentForm] = useState(emptyShipmentForm)

  const [editingShipment, setEditingShipment] = useState(null)
  // TRACK SHIPMENT STATES
  const [trackNumber, setTrackNumber] = useState('')
  const [trackedShipment, setTrackedShipment] = useState(null)
  const [trackLoading, setTrackLoading] = useState(false)
  const [trackError, setTrackError] = useState('')

// TRACKING HISTORY STATES
const [trackingHistory, setTrackingHistory] = useState([])
const [historyLoading, setHistoryLoading] = useState(false)
const [historyError, setHistoryError] = useState('')
const [historySearch, setHistorySearch] = useState('')

// PAYMENT STATES
const [payments, setPayments] = useState([])
const [paymentLoading, setPaymentLoading] = useState(false)
const [paymentError, setPaymentError] = useState('')
const [paymentSearch, setPaymentSearch] = useState('')
const [paymentMessage, setPaymentMessage] = useState('')

const [showPaymentForm, setShowPaymentForm] = useState(false)
const [editingPayment, setEditingPayment] = useState(null)

const [paymentForm, setPaymentForm] = useState({
  amount: '',
  paymentMethod: 'UPI',
  paymentStatus: 'SUCCESS',
  paymentDateTime: ''
})

// PACKAGE STATES
const [packages, setPackages] = useState([])
const [packageLoading, setPackageLoading] = useState(false)
const [packageError, setPackageError] = useState('')
const [packageSearch, setPackageSearch] = useState('')
const [showPackageForm, setShowPackageForm] = useState(false)
const [editingPackage, setEditingPackage] = useState(null)

const [packageForm, setPackageForm] = useState({
  packageType: '',
  fragile: false,
  dimensions: ''
})

const [packageMessage, setPackageMessage] = useState('')

const menuItems = [
  { name: 'Dashboard', icon: '▦' },
  { name: 'Shipments', icon: '📦' },
  { name: 'Track Shipment', icon: '⌖' },
  { name: 'Customers', icon: '♙' },
  { name: 'Delivery Agents', icon: '♧' },
  { name: 'Package Management', icon: '📦' },
  { name: 'Payments', icon: '▤' },
  { name: 'Warehouses', icon: '▣' },
  { name: 'Tracking History', icon: '◷' }
]
  // WAREHOUSE STATES
const [warehouses, setWarehouses] = useState([])
const [warehouseLoading, setWarehouseLoading] = useState(false)
const [warehouseError, setWarehouseError] = useState('')
const [warehouseSearch, setWarehouseSearch] = useState('')
const [showWarehouseForm, setShowWarehouseForm] = useState(false)
const [editingWarehouse, setEditingWarehouse] = useState(null)

const [warehouseForm, setWarehouseForm] = useState({
  name: '',
  location: '',
  capacity: '',
  contact: ''
})
const [warehouseMessage, setWarehouseMessage] = useState('')
// PACKAGE FUNCTIONS

async function fetchPackages() {
  setPackageLoading(true)
  setPackageError('')

  try {
    const response = await fetch(PACKAGE_API, {
  credentials: 'include'
})

    if (!response.ok) {
      throw new Error(`Unable to load packages. Status: ${response.status}`)
    }

    setPackages(await response.json())
  } catch (err) {
    setPackageError(err.message || 'Unable to connect to backend.')
  } finally {
    setPackageLoading(false)
  }
}

function openAddPackageForm() {
  setEditingPackage(null)
  setPackageForm({
    packageType: '',
    fragile: false,
    dimensions: ''
  })
  setPackageMessage('')
  setPackageError('')
  setShowPackageForm(true)
}

function openEditPackageForm(packageEntry) {
  setEditingPackage(packageEntry)
  setPackageForm({
    packageType: packageEntry.packageType || '',
    fragile: packageEntry.fragile || false,
    dimensions: packageEntry.dimensions || ''
  })
  setPackageMessage('')
  setPackageError('')
  setShowPackageForm(true)
}

async function savePackage(event) {
  event.preventDefault()
  setPackageError('')
  setPackageMessage('')

  const isEditing = editingPackage !== null

  try {
    const response = await fetch(
      isEditing
        ? `${PACKAGE_API}/${editingPackage.id}`
        : PACKAGE_API,
      {
        method: isEditing ? 'PUT' : 'POST',
credentials: 'include',
headers: {
  'Content-Type': 'application/json'
},
        body: JSON.stringify(packageForm)
      }
    )

    if (!response.ok) {
      throw new Error(
        await response.text() || `Request failed: ${response.status}`
      )
    }

    setPackageMessage(
      isEditing
        ? 'Package updated successfully!'
        : 'Package added successfully!'
    )

    setShowPackageForm(false)
    setEditingPackage(null)

    setPackageForm({
      packageType: '',
      fragile: false,
      dimensions: ''
    })

    await fetchPackages()
  } catch (err) {
    setPackageError(err.message || 'Unable to save package.')
  }
}

async function deletePackage(packageEntry) {
  if (!window.confirm(
    `Are you sure you want to delete ${packageEntry.packageType}?`
  )) {
    return
  }

  setPackageError('')
  setPackageMessage('')

  try {
    const response = await fetch(
      `${PACKAGE_API}/${packageEntry.id}`,
{
  method: 'DELETE',
  credentials: 'include'
}
    )

    if (!response.ok) {
      const errorData = await response.json()

      throw new Error(
        errorData.message ||
        (response.status === 409
          ? 'Cannot delete this package because it is assigned to a shipment.'
          : `Delete failed: ${response.status}`)
      )
    }

    setPackageMessage('Package deleted successfully!')
    await fetchPackages()

  } catch (err) {
    setPackageError(
      err.message || 'Unable to delete package.'
    )
  }
}
  // CUSTOMER FUNCTIONS
  async function fetchCustomers() {
    setCustomerLoading(true)
    setCustomerError('')

    try {
      const response = await fetch(CUSTOMER_API, {
        credentials: 'include'
      })
      

      if (!response.ok) {
        throw new Error(`Unable to load customers. Status: ${response.status}`)
      }

      setCustomers(await response.json())
    } catch (err) {
      setCustomerError(err.message || 'Unable to connect to backend.')
    } finally {
      setCustomerLoading(false)
    }
  }

  function openAddCustomerForm() {
    setEditingCustomer(null)
    setCustomerForm({
      name: '',
      address: '',
      contact: '',
      email: ''
    })
    setShowCustomerForm(true)
  }

  function openEditCustomerForm(customer) {
    setEditingCustomer(customer)
    setCustomerForm({
      name: customer.name || '',
      address: customer.address || '',
      contact: customer.contact || '',
      email: customer.email || ''
    })
    setShowCustomerForm(true)
  }

async function saveCustomer(event) {
  event.preventDefault()
  setCustomerError('')
  setCustomerContactError('')

  // Validate contact number
  if (!/^[0-9]{10}$/.test(customerForm.contact)) {
    setCustomerContactError(
      'Contact number must contain exactly 10 digits.'
    )
    return
  }

  const isEditing = editingCustomer !== null

  const url = isEditing
    ? `${CUSTOMER_API}/${editingCustomer.id}`
    : CUSTOMER_API

  try {
    const response = await fetch(url, {
      method: isEditing ? 'PUT' : 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(customerForm)
    })

    if (!response.ok) {
      throw new Error(
        await response.text() || `Request failed: ${response.status}`
      )
    }

    setShowCustomerForm(false)
    setEditingCustomer(null)
    setCustomerContactError('')
    await fetchCustomers()

  } catch (err) {
    setCustomerError(err.message || 'Unable to save customer.')
  }
}

  async function deleteCustomer(customer) {
    if (!window.confirm(`Are you sure you want to delete ${customer.name}?`)) {
      return
    }

    setCustomerError('')

    try {
      const response = await fetch(
        `${CUSTOMER_API}/${customer.id}`,
        {
          method: 'DELETE',
          credentials: 'include' 
        }
      )
     

      if (!response.ok) {
        throw new Error(
          await response.text() || `Delete failed: ${response.status}`
        )
      }

      await fetchCustomers()
    } catch (err) {
      setCustomerError(err.message || 'Unable to delete customer.')
    }
  }

  // DELIVERY AGENT FUNCTIONS
  async function fetchAgents() {
    setAgentLoading(true)
    setAgentError('')

    try {
      const response = await fetch(AGENT_API, {
        credentials: 'include'
      }
    )

      if (!response.ok) {
        throw new Error(
          `Unable to load delivery agents. Status: ${response.status}`
        )
      }

      setAgents(await response.json())
    } catch (err) {
      setAgentError(err.message || 'Unable to connect to backend.')
    } finally {
      setAgentLoading(false)
    }
  }

  function openAddAgentForm() {
  setEditingAgent(null)
  setAgentContactError('')

  setAgentForm({
    name: '',
    contact: '',
    rating: '',
    availability: true,
    status: true,
    vehicleNo: ''
  })

  setShowAgentForm(true)
}
  function openEditAgentForm(agent) {
  setEditingAgent(agent)
  setAgentContactError('')

  setAgentForm({
    name: agent.name || '',
    contact: agent.contact || '',
    rating: agent.rating ?? '',
    availability: agent.availability ?? true,
    status: agent.status ?? true,
    vehicleNo: agent.vehicleNo || ''
  })

  setShowAgentForm(true)
}
  function handleAgentInput(event) {
    const { name, value } = event.target

    setAgentForm(previous => ({
      ...previous,
      [name]: value
    }))
  }

  function handleAgentBoolean(event) {
    const { name, value } = event.target

    setAgentForm(previous => ({
      ...previous,
      [name]: value === 'true'
    }))
  }

async function saveAgent(event) {
  event.preventDefault()
  setAgentError('')
  setAgentContactError('')

  if (!/^[0-9]{10}$/.test(agentForm.contact)) {
    setAgentContactError(
      'Contact number must contain exactly 10 digits.'
    )
    return
  }

  const isEditing = editingAgent !== null

  const url = isEditing
    ? `${AGENT_API}/${editingAgent.id}`
    : AGENT_API

  const agentData = {
    ...agentForm,
    rating: Number(agentForm.rating)
  }

  try {
    const response = await fetch(url, {
      method: isEditing ? 'PUT' : 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(agentData)
    })

    if (!response.ok) {
      throw new Error(
        await response.text() || `Request failed: ${response.status}`
      )
    }

    setShowAgentForm(false)
    setEditingAgent(null)
    setAgentContactError('')
    await fetchAgents()

  } catch (err) {
    setAgentError(err.message || 'Unable to save delivery agent.')
  }
}


  async function deleteAgent(agent) {
    if (!window.confirm(`Are you sure you want to delete ${agent.name}?`)) {
      return
    }

    setAgentError('')

    try {
      const response = await fetch(
        `${AGENT_API}/${agent.id}`,
        {
          method: 'DELETE',
          credentials: 'include'
        }
      )
      if (!response.ok) {
        throw new Error(
          await response.text() || `Delete failed: ${response.status}`
        )
      }

      await fetchAgents()
    } catch (err) {
      setAgentError(err.message || 'Unable to delete delivery agent.')
    }
  }
  
// SHIPMENT FUNCTIONS

// FETCH SHIPMENTS
async function fetchShipments() {
  setShipmentLoading(true)
  setShipmentError('')

  try {
    const response = await fetch(SHIPMENT_API, {
      credentials: 'include'
    })

    if (!response.ok) {
      throw new Error(
        `Unable to load shipments. Status: ${response.status}`
      )
    }

    const data = await response.json()

console.log('Shipments API Data:', data)
console.log('Is Array:', Array.isArray(data))
console.log('Shipments Count:', data.length)

setShipments(Array.isArray(data) ? data : [])

  } catch (err) {
    setShipmentError(err.message || 'Unable to connect to backend.')
  } finally {
    setShipmentLoading(false)
  }
}

// SAVE SHIPMENT FUNCTION
async function saveShipment(event) {
  event.preventDefault()

  setShipmentError('')
  setShipmentSaving(true)

  const shipmentData = {
    trackingNumber: shipmentForm.trackingNumber,
    source: shipmentForm.source,
    destination: shipmentForm.destination,
    weight: Number(shipmentForm.weight),
    shipmentDate: shipmentForm.shipmentDate,
    deliveryDate: shipmentForm.deliveryDate,
    status: shipmentForm.status
  }

  // ADD MODE: Include customer, agent, package, warehouse and payment
  if (!editingShipment) {
    shipmentData.customer = {
      id: Number(shipmentForm.customerId)
    }

    shipmentData.deliveryAgent = shipmentForm.agentId
      ? { id: Number(shipmentForm.agentId) }
      : null

    shipmentData.packageEntry = shipmentForm.packageId
      ? { id: Number(shipmentForm.packageId) }
      : null

    shipmentData.warehouse = shipmentForm.warehouseId
      ? { id: Number(shipmentForm.warehouseId) }
      : null

    shipmentData.payment = shipmentForm.paymentId
      ? { id: Number(shipmentForm.paymentId) }
      : null
  }

  try {
    const response = await fetch(
      editingShipment
        ? `${SHIPMENT_API}/${editingShipment.id}`
        : SHIPMENT_API,
      {
        method: editingShipment ? 'PUT' : 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(shipmentData)
      }
    )

    if (!response.ok) {
      const errorMessage = await response.text()

      throw new Error(
        errorMessage ||
        `Unable to save shipment. Status: ${response.status}`
      )
    }

    // EDIT MODE: Assign package, warehouse and payment
    if (editingShipment) {
      const shipmentId = editingShipment.id

      const assignments = [
        {
          id: shipmentForm.packageId,
          url: `${SHIPMENT_API}/${shipmentId}/package/${shipmentForm.packageId}`
        },
        {
          id: shipmentForm.warehouseId,
          url: `${SHIPMENT_API}/${shipmentId}/warehouse/${shipmentForm.warehouseId}`
        },
        {
          id: shipmentForm.paymentId,
          url: `${SHIPMENT_API}/${shipmentId}/payment/${shipmentForm.paymentId}`
        }
      ]

      for (const assignment of assignments) {
        if (assignment.id) {
          const assignResponse = await fetch(assignment.url, {
            method: 'PUT',
            credentials: 'include'
          })

          if (!assignResponse.ok) {
            const errorMessage = await assignResponse.text()

            throw new Error(
              errorMessage || 'Unable to assign shipment relationship.'
            )
          }
        }
      }
    }

    setShowShipmentForm(false)
    setShipmentForm(emptyShipmentForm)
    setEditingShipment(null)

    await fetchShipments()

  } catch (err) {
    setShipmentError(err.message || 'Unable to save shipment.')
  } finally {
    setShipmentSaving(false)
  }
}

// HANDLE SHIPMENT INPUT
function handleShipmentInput(event) {
  const { name, value } = event.target

  setShipmentForm(previous => ({
    ...previous,
    [name]: value
  }))
}

// DELETE SHIPMENT FUNCTION
async function deleteShipment(shipmentId) {
  const confirmDelete = window.confirm(
    'Are you sure you want to delete this shipment?'
  )

  if (!confirmDelete) return

  setShipmentError('')

  try {
    const response = await fetch(`${SHIPMENT_API}/${shipmentId}`, {
      method: 'DELETE',
      credentials: 'include'
    })

    if (!response.ok) {
      const errorMessage = await response.text()

      throw new Error(
        errorMessage ||
        `Unable to delete shipment. Status: ${response.status}`
      )
    }

    await fetchShipments()

    alert('Shipment deleted successfully!')

  } catch (error) {
    setShipmentError(error.message || 'Unable to delete shipment.')
  }
}

  

// HANDLE SHIPMENT INPUT
function handleShipmentInput(event) {
  const { name, value } = event.target

  setShipmentForm(previous => ({
    ...previous,
    [name]: value
  }))
}
// DELETE SHIPMENT FUNCTION
async function deleteShipment(shipmentId) {
  const confirmDelete = window.confirm(
    'Are you sure you want to delete this shipment?'
  )

  if (!confirmDelete) return

  setShipmentError('')

  try {
    const response = await fetch(`${SHIPMENT_API}/${shipmentId}`, {
      method: 'DELETE',
      credentials: 'include'
    })

    if (!response.ok) {
      const errorMessage = await response.text()

      throw new Error(
        errorMessage || `Unable to delete shipment. Status: ${response.status}`
      )
    }

    await fetchShipments()

    alert('Shipment deleted successfully!')

  } catch (error) {
    setShipmentError(error.message || 'Unable to delete shipment.')
  }
}
  // TRACK SHIPMENT FUNCTION
  async function trackShipment(event) {
    event.preventDefault()

    if (!trackNumber.trim()) {
      setTrackError('Please enter a tracking number.')
      setTrackedShipment(null)
      return
    }

    setTrackLoading(true)
    setTrackError('')
    setTrackedShipment(null)

    try {
      const response = await fetch(SHIPMENT_API, {
        credentials: 'include'
      }
    )

      if (!response.ok) {
        throw new Error(`Unable to fetch shipment. Status: ${response.status}`)
      }

      const data = await response.json()

      const found = data.find(
  shipment =>
    String(shipment.trackingNumber || '').trim().toLowerCase() ===
    trackNumber.trim().toLowerCase()
)
      if (!found) {
        setTrackError('No shipment found with this tracking number.')
      } else {
        setTrackedShipment(found)
      }
    } catch (err) {
      setTrackError(err.message || 'Unable to connect to backend.')
    } finally {
      setTrackLoading(false)
    }
  }

  // TRACKING HISTORY FUNCTION
  async function fetchTrackingHistory() {
    setHistoryLoading(true)
    setHistoryError('')

    try {
      const response = await fetch(TRACKING_HISTORY_API, {
  credentials: 'include'
})

      if (!response.ok) {
        throw new Error(
          `Unable to load tracking history. Status: ${response.status}`
        )
      }

      const data = await response.json()
      setTrackingHistory(Array.isArray(data) ? data : [])
    } catch (err) {
      setHistoryError(err.message || 'Unable to connect to backend.')
    } finally {
      setHistoryLoading(false)
    }
  }

  // PAYMENT FUNCTION
  async function fetchPayments() {
    setPaymentLoading(true)
    setPaymentError('')

    try {
      const response = await fetch(PAYMENT_API, {
  credentials: 'include'
})

      if (!response.ok) {
        throw new Error(`Unable to load payments. Status: ${response.status}`)
      }

      const data = await response.json()
      setPayments(Array.isArray(data) ? data : [])
    } catch (err) {
      setPaymentError(err.message || 'Unable to connect to backend.')
    } finally {
      setPaymentLoading(false)
    }
  }
 // FETCH WAREHOUSES FROM BACKEND
async function fetchWarehouses() {
  setWarehouseLoading(true)
  setWarehouseError('')

  try {
    const response = await fetch(WAREHOUSE_API, {
  credentials: 'include'
})

    if (!response.ok) {
      throw new Error(`Unable to load warehouses. Status: ${response.status}`)
    }

    const data = await response.json()
    setWarehouses(Array.isArray(data) ? data : [])
  } catch (error) {
    setWarehouseError(error.message || 'Unable to connect to backend.')
  } finally {
    setWarehouseLoading(false)
  }
}

// ADD / UPDATE WAREHOUSE
async function addWarehouse(event) {
  event.preventDefault()

  setWarehouseError('')
  setWarehouseMessage('')

  const warehouseData = {
    name: warehouseForm.name.trim(),
    location: warehouseForm.location.trim(),
    capacity: Number(warehouseForm.capacity),
    contact: warehouseForm.contact.trim()
  }

  try {
    const isEditing = editingWarehouse !== null

    const response = await fetch(
      isEditing
        ? `${WAREHOUSE_API}/${editingWarehouse.id}`
        : WAREHOUSE_API,
      {
  method: isEditing ? 'PUT' : 'POST',
  credentials: 'include',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(warehouseData)
}
    )

    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(
        errorText || `Unable to save warehouse. Status: ${response.status}`
      )
    }

    setWarehouseMessage(
      isEditing
        ? 'Warehouse updated successfully!'
        : 'Warehouse added successfully!'
    )

    setWarehouseForm({
      name: '',
      location: '',
      capacity: '',
      contact: ''
    })

    setEditingWarehouse(null)
    setShowWarehouseForm(false)

    await fetchWarehouses()

  } catch (error) {
    setWarehouseError(error.message || 'Unable to save warehouse.')
  }
}
  // LOAD DATA WHEN OPENING A PAGE
useEffect(() => {

  console.log('Active Menu:', activeMenu)
  console.log('Authenticated:', isAuthenticated)

  if (!isAuthenticated) {
    console.log('Admin is not authenticated')
    return
  }

  if (activeMenu === 'Dashboard') fetchShipments()
  if (activeMenu === 'Customers') fetchCustomers()
  if (activeMenu === 'Delivery Agents') fetchAgents()
  if (activeMenu === 'Shipments') {
    console.log('Fetching shipments...')
    fetchShipments()
  }
  if (activeMenu === 'Track Shipment') fetchShipments()
  if (activeMenu === 'Tracking History') fetchTrackingHistory()
  if (activeMenu === 'Payments') fetchPayments()
  if (activeMenu === 'Warehouses') fetchWarehouses()
  if (activeMenu === 'Package Management') fetchPackages()

}, [activeMenu, isAuthenticated])
  
  // CUSTOMER PAGE
  function renderCustomers() {
    const filteredCustomers = customers.filter(customer => {
      const search = customerSearch.toLowerCase()

      return (
        String(customer.name || '').toLowerCase().includes(search) ||
        String(customer.email || '').toLowerCase().includes(search) ||
        String(customer.contact || '').toLowerCase().includes(search) ||
        String(customer.address || '').toLowerCase().includes(search)
      )
    })

    return (
      <section className="content-card">
        <div className="section-heading">
          <div>
            <h2>Customer Management</h2>
            <p>Manage your registered courier customers.</p>
          </div>

          <button className="view-button" onClick={openAddCustomerForm}>
            + Add Customer
          </button>
        </div>

        <div style={{ margin: '20px 0' }}>
          <input
            placeholder="Search customers..."
            value={customerSearch}
            onChange={e => setCustomerSearch(e.target.value)}
            style={{ ...inputStyle, maxWidth: '420px' }}
          />
        </div>

        {customerError && (
          <p style={{ color: '#c62828' }}>{customerError}</p>
        )}

        {customerLoading ? (
          <p>Loading customers...</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>CUSTOMER NAME</th>
                  <th>EMAIL</th>
                  <th>CONTACT</th>
                  <th>ADDRESS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {filteredCustomers.length === 0 ? (
                  <tr>
                    <td colSpan="6" style={{ textAlign: 'center', padding: '25px' }}>
                      No customers found.
                    </td>
                  </tr>
                ) : filteredCustomers.map(customer => (
                  <tr key={customer.id}>
                    <td>{customer.id}</td>
                    <td>{customer.name}</td>
                    <td>{customer.email}</td>
                    <td>{customer.contact}</td>
                    <td>{customer.address}</td>

                    <td>
                      <button
                        type="button"
                        onClick={() => openEditCustomerForm(customer)}
                        style={{
                          backgroundColor: '#eff6ff',
                          color: '#1e293b',
                          border: 'none',
                          padding: '8px 14px',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          fontWeight: '600',
                          marginRight: '8px'
                        }}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteCustomer(customer)}
                        style={{
                          backgroundColor: '#dc2626',
                          color: '#ffffff',
                          border: 'none',
                          padding: '8px 14px',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          fontWeight: '600'
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <p style={{ marginTop: '18px', color: '#64748b', fontSize: '14px' }}>
          Total customers: {customers.length}
        </p>

        {showCustomerForm && (
          <div style={overlayStyle}>
            <div style={modalStyle}>
              <h2>{editingCustomer ? 'Edit Customer' : 'Add Customer'}</h2>

              <form onSubmit={saveCustomer}>
                <label style={labelStyle}>Customer Name</label>
                <input
                  name="name"
                  value={customerForm.name}
                  onChange={e => setCustomerForm({ ...customerForm, name: e.target.value })}
                  required
                  style={inputStyle}
                />

                <label style={labelStyle}>Email</label>
                <input
                  name="email"
                  type="email"
                  value={customerForm.email}
                  onChange={e => setCustomerForm({ ...customerForm, email: e.target.value })}
                  required
                  style={inputStyle}
                />

                
<label style={labelStyle}>Contact</label>
<input
  name="contact"
  type="text"
  inputMode="numeric"
  value={customerForm.contact}
  onChange={e => {
    const value = e.target.value

    setCustomerForm({
      ...customerForm,
      contact: value
    })

    if (value && !/^[0-9]{10}$/.test(value)) {
      setCustomerContactError(
        'Contact number must contain exactly 10 digits.'
      )
    } else {
      setCustomerContactError('')
    }
  }}
  required
  style={inputStyle}
/>

{customerContactError && (
  <div style={{ marginTop: '5px', marginBottom: '12px' }}>
    <p style={{ color: '#c62828', fontSize: '13px', margin: '0 0 4px 0' }}>
      {customerContactError}
    </p>
    <p style={{ color: '#64748b', fontSize: '12px', margin: 0 }}>
      Please enter a valid 10-digit mobile number.
    </p>
  </div>
)}


                <label style={labelStyle}>Address</label>
                <input
                  name="address"
                  value={customerForm.address}
                  onChange={e => setCustomerForm({ ...customerForm, address: e.target.value })}
                  required
                  style={inputStyle}
                />

                <div style={actionsStyle}>
                  <button
                    type="button"
                    onClick={() => setShowCustomerForm(false)}
                    style={cancelStyle}
                  >
                    Cancel
                  </button>

                  <button type="submit" className="view-button">
                    {editingCustomer ? 'Update Customer' : 'Save Customer'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </section>
    )
  }


  
  // DELIVERY AGENTS PAGE
  function renderAgents() {
    const filteredAgents = agents.filter(agent => {
      const search = agentSearch.toLowerCase()

      return (
        String(agent.name || '').toLowerCase().includes(search) ||
        String(agent.contact || '').toLowerCase().includes(search) ||
        String(agent.vehicleNo || '').toLowerCase().includes(search)
      )
    })

    return (
      <section className="content-card">
        <div className="section-heading">
          <div>
            <h2>Delivery Agent Management</h2>
            <p>Manage your registered delivery agents.</p>
          </div>

          <button className="view-button" onClick={openAddAgentForm}>
            + Add Delivery Agent
          </button>
        </div>

        <div style={{ margin: '20px 0' }}>
          <input
            placeholder="Search by name, contact or vehicle number..."
            value={agentSearch}
            onChange={e => setAgentSearch(e.target.value)}
            style={{ ...inputStyle, maxWidth: '420px' }}
          />
        </div>

        {agentError && (
          <p style={{
            color: '#c62828',
            background: '#ffebee',
            padding: '12px',
            borderRadius: '8px'
          }}>
            {agentError}
          </p>
        )}

        {agentLoading ? (
          <p>Loading delivery agents...</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>AGENT NAME</th>
                  <th>CONTACT</th>
                  <th>RATING</th>
                  <th>AVAILABILITY</th>
                  <th>STATUS</th>
                  <th>VEHICLE NO.</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {filteredAgents.length === 0 ? (
                  <tr>
                    <td colSpan="8" style={{ textAlign: 'center', padding: '25px' }}>
                      No delivery agents found.
                    </td>
                  </tr>
                ) : filteredAgents.map(agent => (
                  <tr key={agent.id}>
                    <td>{agent.id}</td>
                    <td>{agent.name}</td>
                    <td>{agent.contact}</td>
                    <td>⭐ {agent.rating}</td>
                    <td>{agent.availability ? 'Available' : 'Unavailable'}</td>
                    <td>{agent.status ? 'Active' : 'Inactive'}</td>
                    <td>{agent.vehicleNo}</td>

                    <td>
                      <button
                        type="button"
                        onClick={() => openEditAgentForm(agent)}
                        style={{
                          backgroundColor: '#eff6ff',
                          color: '#1e293b',
                          border: 'none',
                          padding: '8px 14px',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          fontWeight: '600',
                          marginRight: '8px'
                        }}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteAgent(agent)}
                        style={{
                          backgroundColor: '#dc2626',
                          color: '#ffffff',
                          border: 'none',
                          padding: '8px 14px',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          fontWeight: '600'
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <p style={{ marginTop: '18px', color: '#64748b', fontSize: '14px' }}>
          Total delivery agents: {agents.length}
        </p>

        {showAgentForm && (
          <div style={overlayStyle}>
            <div style={modalStyle}>
              <h2>{editingAgent ? 'Edit Delivery Agent' : 'Add Delivery Agent'}</h2>

              <form onSubmit={saveAgent}>
                <label style={labelStyle}>Agent Name</label>
                <input
                  name="name"
                  value={agentForm.name}
                  onChange={handleAgentInput}
                  required
                  style={inputStyle}
                  placeholder="Enter agent name"
                />

                
<label style={labelStyle}>Contact</label>
<input
  name="contact"
  type="text"
  inputMode="numeric"
  value={agentForm.contact}
  onChange={e => {
    const value = e.target.value

    handleAgentInput(e)

    if (value && !/^[0-9]{10}$/.test(value)) {
      setAgentContactError(
        'Contact number must contain exactly 10 digits.'
      )
    } else {
      setAgentContactError('')
    }
  }}
  required
  style={inputStyle}
  placeholder="Enter contact number"
/>

{agentContactError && (
  <div style={{ marginTop: '5px', marginBottom: '12px' }}>
    <p style={{
      color: '#c62828',
      fontSize: '13px',
      margin: '0 0 4px 0'
    }}>
      {agentContactError}
    </p>

    <p style={{
      color: '#64748b',
      fontSize: '12px',
      margin: 0
    }}>
      Please enter a valid 10-digit mobile number.
    </p>
  </div>
)}


                <label style={labelStyle}>Rating</label>
                <input
                  name="rating"
                  type="number"
                  min="0"
                  max="5"
                  step="0.1"
                  value={agentForm.rating}
                  onChange={handleAgentInput}
                  required
                  style={inputStyle}
                  placeholder="Enter rating (0 to 5)"
                />

                <label style={labelStyle}>Vehicle Number</label>
                <input
                  name="vehicleNo"
                  value={agentForm.vehicleNo}
                  onChange={handleAgentInput}
                  required
                  style={inputStyle}
                  placeholder="Enter vehicle number"
                />

                <label style={labelStyle}>Availability</label>
                <select
                  name="availability"
                  value={String(agentForm.availability)}
                  onChange={handleAgentBoolean}
                  style={inputStyle}
                >
                  <option value="true">Available</option>
                  <option value="false">Unavailable</option>
                </select>

                <label style={labelStyle}>Status</label>
                <select
                  name="status"
                  value={String(agentForm.status)}
                  onChange={handleAgentBoolean}
                  style={inputStyle}
                >
                  <option value="true">Active</option>
                  <option value="false">Inactive</option>
                </select>

                <div style={actionsStyle}>
                  <button
                    type="button"
                    onClick={() => setShowAgentForm(false)}
                    style={cancelStyle}
                  >
                    Cancel
                  </button>

                  <button type="submit" className="view-button">
                    {editingAgent ? 'Update Agent' : 'Save Agent'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </section>
    )
  }

// OPEN ADD SHIPMENT FORM
function openAddShipmentForm() {
  setShipmentForm(emptyShipmentForm)
  setEditingShipment(null)
  setShipmentError('')
  setShowShipmentForm(true)

  fetchCustomers()
  fetchAgents()
  fetchPackages()
  fetchWarehouses()
  fetchPayments()
}

// OPEN EDIT SHIPMENT FORM
function openEditShipmentForm(shipment) {
  setEditingShipment(shipment)

  setShipmentForm({
    trackingNumber: shipment.trackingNumber || '',
    source: shipment.source || '',
    destination: shipment.destination || '',
    weight: shipment.weight ?? '',
    shipmentDate: shipment.shipmentDate || '',
    deliveryDate: shipment.deliveryDate || '',
    status: shipment.status || 'Booked',
    customerId: shipment.customer?.id || '',
    agentId: shipment.deliveryAgent?.id || '',
    packageId: shipment.packageEntry?.id || '',
    warehouseId: shipment.warehouse?.id || '',
    paymentId: shipment.payment?.id || ''
  })

  setShipmentError('')
  setShowShipmentForm(true)

  fetchCustomers()
  fetchAgents()
  fetchPackages()
  fetchWarehouses()
  fetchPayments()
}


// SHIPMENTS PAGE
function renderShipments() {
  const filteredShipments = shipments.filter(shipment => {
    const search = shipmentSearch.toLowerCase()

    return (
      String(shipment.trackingNumber || '').toLowerCase().includes(search) ||
      String(shipment.source || '').toLowerCase().includes(search) ||
      String(shipment.destination || '').toLowerCase().includes(search) ||
      String(shipment.status || '').toLowerCase().includes(search)
    )
  })

  return (
    <section className="content-card">
      <div className="section-heading">
        <div>
          <h2>Shipment Management</h2>
          <p>View and monitor all registered shipments.</p>
        </div>

        <button className="view-button" onClick={openAddShipmentForm}>
          + Add Shipment
        </button>
      </div>

      <div style={{ margin: '20px 0' }}>
        <input
          placeholder="Search tracking number, source, destination or status..."
          value={shipmentSearch}
          onChange={e => setShipmentSearch(e.target.value)}
          style={{ ...inputStyle, maxWidth: '450px' }}
        />
      </div>

      {shipmentError && (
        <p style={{
          color: '#c62828',
          background: '#ffebee',
          padding: '12px',
          borderRadius: '8px'
        }}>
          {shipmentError}
        </p>
      )}

      {shipmentLoading ? (
        <p>Loading shipments...</p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>TRACKING NUMBER</th>
                <th>SOURCE</th>
                <th>DESTINATION</th>
                <th>CUSTOMER</th>
                <th>DELIVERY AGENT</th>
                <th>WEIGHT</th>
                <th>SHIPMENT DATE</th>
                <th>DELIVERY DATE</th>
                <th>STATUS</th>
                <th>PACKAGE</th>
                <th>PAYMENT</th>
                <th>WAREHOUSE</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredShipments.length === 0 ? (
                <tr>
                  <td
                    colSpan="14"
                    style={{ textAlign: 'center', padding: '25px' }}
                  >
                    No shipments found.
                  </td>
                </tr>
              ) : (
                filteredShipments.map(shipment => (
                  <tr key={shipment.id}>
                    <td>{shipment.id}</td>

                    <td>
                      <strong>{shipment.trackingNumber}</strong>
                    </td>

                    <td>{shipment.source}</td>

                    <td>{shipment.destination}</td>

                    <td>
                      {shipment.customer?.name || 'Not Assigned'}
                    </td>

                    <td>
                      {shipment.deliveryAgent?.name || 'Not Assigned'}
                    </td>

                    <td>{shipment.weight} kg</td>

                    <td>{shipment.shipmentDate}</td>

                    <td>{shipment.deliveryDate}</td>

                    <td>{shipment.status}</td>

                    <td>
                      {shipment.packageEntry?.packageType || 'Not Assigned'}
                    </td>

                    <td>
                      {shipment.payment
                        ? `${shipment.payment.amount} (${shipment.payment.paymentStatus})`
                        : 'Not Assigned'}
                    </td>

                    <td>
                      {shipment.warehouse?.name || 'Not Assigned'}
                    </td>

                    <td>
                      <button
                        className="view-button"
                        onClick={() => openEditShipmentForm(shipment)}
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => deleteShipment(shipment.id)}
                        style={{
                          background: '#dc2626',
                          color: 'white',
                          border: 'none',
                          padding: '8px 14px',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          marginLeft: '8px'
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      <p style={{
        marginTop: '18px',
        color: '#64748b',
        fontSize: '14px'
      }}>
        Total shipments: {shipments.length}
      </p>

      {showShipmentForm && (
        <div style={overlayStyle}>
          <div style={modalStyle}>
            <h2>
              {editingShipment ? 'Edit Shipment' : 'Add New Shipment'}
            </h2>

            <p style={{ color: '#64748b', fontSize: '14px' }}>
              Enter shipment details and select the registered customer.
            </p>

            <form onSubmit={saveShipment}>
              <label style={labelStyle}>Tracking Number</label>
              <input
                name="trackingNumber"
                value={shipmentForm.trackingNumber}
                onChange={handleShipmentInput}
                required
                style={inputStyle}
                placeholder="Example: TRK5001"
              />

              <label style={labelStyle}>Source</label>
              <input
                name="source"
                value={shipmentForm.source}
                onChange={handleShipmentInput}
                required
                style={inputStyle}
                placeholder="Enter source city"
              />

              <label style={labelStyle}>Destination</label>
              <input
                name="destination"
                value={shipmentForm.destination}
                onChange={handleShipmentInput}
                required
                style={inputStyle}
                placeholder="Enter destination city"
              />

              <label style={labelStyle}>Weight (kg)</label>
              <input
                name="weight"
                type="number"
                min="0.01"
                step="0.01"
                value={shipmentForm.weight}
                onChange={handleShipmentInput}
                required
                style={inputStyle}
                placeholder="Enter package weight"
              />

              <label style={labelStyle}>Shipment Date</label>
              <input
                name="shipmentDate"
                type="date"
                value={shipmentForm.shipmentDate}
                onChange={handleShipmentInput}
                required
                style={inputStyle}
              />

              <label style={labelStyle}>Expected Delivery Date</label>
              <input
                name="deliveryDate"
                type="date"
                min={shipmentForm.shipmentDate || undefined}
                value={shipmentForm.deliveryDate}
                onChange={handleShipmentInput}
                required
                style={inputStyle}
              />

              <label style={labelStyle}>Status</label>
              <select
                name="status"
                value={shipmentForm.status}
                onChange={handleShipmentInput}
                style={inputStyle}
              >
                <option value="Booked">Booked</option>
                <option value="Pending">Pending</option>
                <option value="In Transit">In Transit</option>
                <option value="Delivered">Delivered</option>
              </select>

              <label style={labelStyle}>Customer</label>
              <select
                name="customerId"
                value={shipmentForm.customerId}
                onChange={handleShipmentInput}
                required
                style={inputStyle}
                disabled={!!editingShipment}
              >
                <option value="">Select Customer</option>

                {customers.map(customer => (
                  <option key={customer.id} value={customer.id}>
                    {customer.name} (ID: {customer.id})
                  </option>
                ))}
              </select>

              <label style={labelStyle}>Delivery Agent (Optional)</label>
              <select
                name="agentId"
                value={shipmentForm.agentId}
                onChange={handleShipmentInput}
                style={inputStyle}
                disabled={!!editingShipment}
              >
                <option value="">Not Assigned</option>

                {agents.map(agent => (
                  <option key={agent.id} value={agent.id}>
                    {agent.name} (ID: {agent.id})
                  </option>
                ))}
              </select>

              {/* PACKAGE */}
              <label style={labelStyle}>Package (Optional)</label>
              <select
                name="packageId"
                value={shipmentForm.packageId}
                onChange={handleShipmentInput}
                style={inputStyle}
              >
                <option value="">Not Assigned</option>

                {packages.map(packageEntry => (
                  <option key={packageEntry.id} value={packageEntry.id}>
                    {packageEntry.packageType} (ID: {packageEntry.id})
                  </option>
                ))}
              </select>

              {/* WAREHOUSE */}
              <label style={labelStyle}>Warehouse (Optional)</label>
              <select
                name="warehouseId"
                value={shipmentForm.warehouseId}
                onChange={handleShipmentInput}
                style={inputStyle}
              >
                <option value="">Not Assigned</option>

                {warehouses.map(warehouse => (
                  <option key={warehouse.id} value={warehouse.id}>
                    {warehouse.name} (ID: {warehouse.id})
                  </option>
                ))}
              </select>

              {/* PAYMENT */}
              <label style={labelStyle}>Payment (Optional)</label>
              <select
                name="paymentId"
                value={shipmentForm.paymentId}
                onChange={handleShipmentInput}
                style={inputStyle}
              >
                <option value="">Not Assigned</option>

                {payments.map(payment => (
                  <option key={payment.id} value={payment.id}>
                    ₹{payment.amount} - {payment.paymentMethod} - {payment.paymentStatus} (ID: {payment.id})
                  </option>
                ))}
              </select>

              {editingShipment && (
                <p style={{ color: '#64748b', fontSize: '12px' }}>
                  Customer and delivery agent assignments cannot be changed
                  in this edit operation.
                </p>
              )}

              {shipmentError && (
                <p style={{ color: '#c62828' }}>{shipmentError}</p>
              )}

              <div style={actionsStyle}>
                <button
                  type="button"
                  onClick={() => {
                    setShowShipmentForm(false)
                    setEditingShipment(null)
                  }}
                  style={cancelStyle}
                  disabled={shipmentSaving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="view-button"
                  disabled={shipmentSaving}
                >
                  {shipmentSaving
                    ? 'Saving...'
                    : editingShipment
                      ? 'Update Shipment'
                      : 'Save Shipment'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  )
}

// TRACK SHIPMENT PAGE
function renderTrackShipment() {
  return (
    <section className="content-card">
      <div className="section-heading">
        <div>
          <h2>Track Your Shipment</h2>
          <p>Enter your tracking number to view shipment details.</p>
        </div>
      </div>

      <form
        onSubmit={trackShipment}
        style={{
          display: 'flex',
          gap: '10px',
          margin: '25px 0',
          flexWrap: 'wrap'
        }}
      >
        <input
          type="text"
          placeholder="Enter tracking number (Example: TRK20261001)"
          value={trackNumber}
          onChange={e => {
            setTrackNumber(e.target.value)
            setTrackError('')
            setTrackedShipment(null)
          }}
          style={{ ...inputStyle, flex: '1', minWidth: '220px' }}
        />

        <button
          type="submit"
          className="view-button"
          disabled={trackLoading}
        >
          {trackLoading ? 'Searching...' : 'Track Shipment'}
        </button>
      </form>

      {trackError && (
        <p style={{
          color: '#c62828',
          background: '#ffebee',
          padding: '12px',
          borderRadius: '8px'
        }}>
          {trackError}
        </p>
      )}

      {trackedShipment && (
        <div style={{
          marginTop: '25px',
          padding: '22px',
          border: '1px solid #dbe2ea',
          borderRadius: '10px',
          background: '#f8fafc'
        }}>
          {/* TRACKING HEADER */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            flexWrap: 'wrap'
          }}>
            <div>
              <p style={{ color: '#64748b', margin: '0 0 5px' }}>
                TRACKING NUMBER
              </p>
              <h2 style={{ margin: 0 }}>
                {trackedShipment.trackingNumber}
              </h2>
            </div>

            <span className="status transit">
              {trackedShipment.status}
            </span>
          </div>

          {/* SHIPMENT DETAILS */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '20px',
            marginTop: '25px'
          }}>
            <div>
              <strong>SOURCE</strong>
              <p>{trackedShipment.source || 'Not Available'}</p>
            </div>

            <div>
              <strong>DESTINATION</strong>
              <p>{trackedShipment.destination || 'Not Available'}</p>
            </div>

            <div>
              <strong>CUSTOMER</strong>
              <p>{trackedShipment.customer?.name || 'Not Assigned'}</p>
            </div>

            <div>
              <strong>DELIVERY AGENT</strong>
              <p>{trackedShipment.deliveryAgent?.name || 'Not Assigned'}</p>
            </div>

            <div>
              <strong>WEIGHT</strong>
              <p>{trackedShipment.weight} kg</p>
            </div>

            <div>
              <strong>SHIPMENT DATE</strong>
              <p>{trackedShipment.shipmentDate || 'Not Available'}</p>
            </div>

            <div>
              <strong>EXPECTED DELIVERY</strong>
              <p>{trackedShipment.deliveryDate || 'Not Available'}</p>
            </div>

            <div>
              <strong>PACKAGE</strong>
              <p>{trackedShipment.packageEntry?.packageType || 'Not Assigned'}</p>
            </div>

            <div>
              <strong>PAYMENT</strong>
              <p>
                {trackedShipment.payment
                  ? `${trackedShipment.payment.amount} (${trackedShipment.payment.paymentStatus})`
                  : 'Not Assigned'}
              </p>
            </div>

            <div>
              <strong>WAREHOUSE</strong>
              <p>{trackedShipment.warehouse?.name || 'Not Assigned'}</p>
            </div>
          </div>

          {/* SHIPMENT ROUTE MAP */}
          <ShipmentMap
            source={trackedShipment.source}
            destination={trackedShipment.destination}
          />
        </div>
      )}
    </section>
  )
}

  // TRACKING HISTORY PAGE
  function renderTrackingHistory() {
    const filteredHistory = trackingHistory.filter(item => {
      const search = historySearch.toLowerCase()

      return (
        String(item.shipment?.trackingNumber || '').toLowerCase().includes(search) ||
        String(item.location || '').toLowerCase().includes(search) ||
        String(item.status || '').toLowerCase().includes(search)
      )
    })

    return (
      <section className="content-card">
        <div className="section-heading">
          <div>
            <h2>Tracking History</h2>
            <p>View shipment movement and status updates.</p>
          </div>
        </div>

        <div style={{ margin: '20px 0' }}>
          <input
            type="text"
            placeholder="Search tracking number, location or status..."
            value={historySearch}
            onChange={e => setHistorySearch(e.target.value)}
            style={{ ...inputStyle, maxWidth: '450px' }}
          />
        </div>

        {historyError && (
          <p style={{
            color: '#c62828',
            background: '#ffebee',
            padding: '12px',
            borderRadius: '8px'
          }}>
            {historyError}
          </p>
        )}

        {historyLoading ? (
          <p>Loading tracking history...</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>TRACKING NUMBER</th>
                  <th>LOCATION</th>
                  <th>STATUS</th>
                  <th>DATE & TIME</th>
                </tr>
              </thead>

              <tbody>
                {filteredHistory.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={{ textAlign: 'center', padding: '25px' }}>
                      No tracking history found.
                    </td>
                  </tr>
                ) : (
                  filteredHistory.map(item => (
                    <tr key={item.id}>
                      <td>{item.id}</td>

                      <td>
                        <strong>
                          {item.shipment?.trackingNumber || 'Not Linked'}
                        </strong>
                      </td>

                      <td>{item.location || 'Not Available'}</td>

                      <td>
                        <span className="status transit">
                          {item.status || 'Not Available'}
                        </span>
                      </td>

                      <td>
                        {item.timestamp
                          ? new Date(item.timestamp).toLocaleString('en-IN')
                          : 'Not Available'}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        <p style={{ marginTop: '18px', color: '#64748b', fontSize: '14px' }}>
          Total tracking records: {trackingHistory.length}
        </p>
      </section>
    )
  }

// DELETE PAYMENT
async function deletePayment(payment) {
  const confirmDelete = window.confirm(
    `Are you sure you want to delete Payment ID ${payment.id}?`
  )

  if (!confirmDelete) return

  setPaymentError('')
  setPaymentMessage('')

  try {
    const response = await fetch(`${PAYMENT_API}/${payment.id}`, {
      method: 'DELETE',
      credentials: 'include'
    })

    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(
        errorText || `Unable to delete payment. Status: ${response.status}`
      )
    }

    setPayments(prevPayments =>
      prevPayments.filter(item => item.id !== payment.id)
    )

    setPaymentMessage('Payment deleted successfully!')

  } catch (error) {
    setPaymentError(error.message || 'Unable to delete payment.')
  }
}

    
// SAVE PAYMENT
async function savePayment() {
  setPaymentError('')
  setPaymentMessage('')

  if (
    !paymentForm.amount ||
    Number(paymentForm.amount) <= 0 ||
    !paymentForm.paymentDateTime
  ) {
    setPaymentError('Please enter a valid amount and payment date/time.')
    return
  }

  const paymentData = {
    amount: Number(paymentForm.amount),
    paymentMethod: paymentForm.paymentMethod,
    paymentStatus: paymentForm.paymentStatus,
    paymentDateTime: paymentForm.paymentDateTime
  }

  try {
    const url = editingPayment
      ? `${PAYMENT_API}/${editingPayment.id}`
      : PAYMENT_API

    const response = await fetch(url, {
      method: editingPayment ? 'PUT' : 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(paymentData)
    })

    if (!response.ok) {
      throw new Error(`Payment save failed: ${response.status}`)
    }

    setPaymentMessage(
      editingPayment
        ? 'Payment updated successfully!'
        : 'Payment added successfully!'
    )

    setShowPaymentForm(false)
    setEditingPayment(null)

    setPaymentForm({
      amount: '',
      paymentMethod: 'UPI',
      paymentStatus: 'SUCCESS',
      paymentDateTime: ''
    })

    // Refresh Payments and Shipments
    await fetchPayments()
    await fetchShipments()

  } catch (error) {
    setPaymentError(error.message || 'Unable to save payment.')
  }
}


  // PAYMENTS PAGE
  function renderPayments() {
    const filteredPayments = payments.filter(payment => {
      const search = paymentSearch.toLowerCase()

      return (
        String(payment.id ?? '').toLowerCase().includes(search) ||
        String(payment.amount ?? '').toLowerCase().includes(search) ||
        String(payment.paymentMethod || payment.method || '')
          .toLowerCase().includes(search) ||
        String(payment.paymentStatus || payment.status || '')
          .toLowerCase().includes(search)
      )
    })

    const totalAmount = payments.reduce(
      (total, payment) => total + Number(payment.amount || 0),
      0
    )

    const successfulPayments = payments.filter(payment =>
      String(payment.paymentStatus || payment.status || '')
        .toUpperCase() === 'SUCCESS'
    ).length

    return (
      <section className="content-card">

        <div className="section-heading">
          <div>
            <h2>Payment Management</h2>
            <p>View and manage all registered shipment payments.</p>
          </div>

          <button
            className="primary-button"
            onClick={() => {
              setEditingPayment(null)
              setPaymentForm({
                amount: '',
                paymentMethod: 'UPI',
                paymentStatus: 'SUCCESS',
                paymentDateTime: ''
              })
              setPaymentMessage('')
              setShowPaymentForm(true)
            }}
          >
            + Add Payment
          </button>
        </div>

        <section className="stats-grid">

          <div className="stat-card">
            <span className="stat-icon blue">₹</span>
            <p>Total Payments</p>
            <h2>{payments.length}</h2>
            <small>Registered payment records</small>
          </div>

          <div className="stat-card">
            <span className="stat-icon green">✓</span>
            <p>Successful Payments</p>
            <h2>{successfulPayments}</h2>
            <small>Successfully completed</small>
          </div>

          <div className="stat-card">
            <span className="stat-icon purple">₹</span>
            <p>Total Amount</p>
            <h2>₹{totalAmount.toLocaleString('en-IN')}</h2>
            <small>Across all payment records</small>
          </div>

        </section>

        {paymentMessage && (
          <p style={{
            color: '#15803d',
            background: '#dcfce7',
            padding: '12px',
            borderRadius: '8px'
          }}>
            {paymentMessage}
          </p>
        )}

        {paymentError && (
          <p style={{
            color: '#c62828',
            background: '#ffebee',
            padding: '12px',
            borderRadius: '8px'
          }}>
            {paymentError}
          </p>
        )}

        {showPaymentForm && (
          <div className="form-card">

            <h3>
              {editingPayment ? 'Edit Payment' : 'Add New Payment'}
            </h3>

            <div className="form-grid">

              <div>
                <label>Amount (₹)</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="Enter payment amount"
                  value={paymentForm.amount}
                  onChange={e =>
                    setPaymentForm({
                      ...paymentForm,
                      amount: e.target.value
                    })
                  }
                />
              </div>

              <div>
                <label>Payment Method</label>
                <select
                  value={paymentForm.paymentMethod}
                  onChange={e =>
                    setPaymentForm({
                      ...paymentForm,
                      paymentMethod: e.target.value
                    })
                  }
                >
                  <option value="UPI">UPI</option>
                  <option value="CASH">Cash</option>
                  <option value="CARD">Card</option>
                  <option value="NET BANKING">Net Banking</option>
                </select>
              </div>

              <div>
                <label>Payment Status</label>
                <select
                  value={paymentForm.paymentStatus}
                  onChange={e =>
                    setPaymentForm({
                      ...paymentForm,
                      paymentStatus: e.target.value
                    })
                  }
                >
                 <option value="SUCCESS">SUCCESS</option>
                 <option value="PAID">PAID</option>
                 <option value="PENDING">PENDING</option>
                 <option value="FAILED">FAILED</option>
                </select>
              </div>

              <div>
                <label>Payment Date & Time</label>
                <input
                  type="datetime-local"
                  value={paymentForm.paymentDateTime}
                  onChange={e =>
                    setPaymentForm({
                      ...paymentForm,
                      paymentDateTime: e.target.value
                    })
                  }
                />
              </div>

            </div>

            <div className="form-actions">

              <button
                className="primary-button"
                onClick={savePayment}
              >
                {editingPayment ? 'Update Payment' : 'Save Payment'}
              </button>

              <button
                className="secondary-button"
                onClick={() => {
                  setShowPaymentForm(false)
                  setEditingPayment(null)
                }}
              >
                Cancel
              </button>

            </div>

          </div>
        )}

        <div style={{ margin: '20px 0' }}>
          <input
            type="text"
            placeholder="Search by payment ID, amount, method or status..."
            value={paymentSearch}
            onChange={e => setPaymentSearch(e.target.value)}
            style={{ ...inputStyle, maxWidth: '450px' }}
          />
        </div>

        {paymentLoading ? (
          <p>Loading payments...</p>
        ) : (

          <div className="table-wrapper">

            <table>
              <thead>
                <tr>
                  <th>PAYMENT ID</th>
                  <th>AMOUNT</th>
                  <th>PAYMENT METHOD</th>
                  <th>PAYMENT STATUS</th>
                  <th>DATE &amp; TIME</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>

                {filteredPayments.length === 0 ? (

                  <tr>
                    <td
                      colSpan="6"
                      style={{
                        textAlign: 'center',
                        padding: '25px'
                      }}
                    >
                      No payment records found.
                    </td>
                  </tr>

                ) : (

                  filteredPayments.map(payment => {

                    const status =
                      payment.paymentStatus || payment.status || 'Unknown'

                    const paymentDate = payment.paymentDateTime

                    return (
                      <tr key={payment.id}>

                        <td>{payment.id}</td>

                        <td>
                          <strong>
                            ₹{Number(payment.amount || 0)
                              .toLocaleString('en-IN')}
                          </strong>
                        </td>

                        <td>
                          {payment.paymentMethod || payment.method || 'N/A'}
                        </td>

                       <td>
  <span className={
    ['SUCCESS', 'PAID'].includes(String(status).toUpperCase())
      ? 'status delivered'
      : 'status pending'
  }>
    {status}
  </span>
</td>

                        <td>
                          {paymentDate
                            ? new Date(paymentDate).toLocaleString('en-IN')
                            : 'Not Available'}
                        </td>

                        <td>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingPayment(payment)

                              setPaymentForm({
                                amount: payment.amount ?? '',
                                paymentMethod:
                                  payment.paymentMethod || payment.method || 'UPI',
                                paymentStatus:
                                  payment.paymentStatus || payment.status || 'SUCCESS',
                                paymentDateTime:
                                  payment.paymentDateTime
                                    ? payment.paymentDateTime.slice(0, 16)
                                    : ''
                              })

                              setPaymentMessage('')
                              setPaymentError('')
                              setShowPaymentForm(true)
                            }}
                            style={{
                              backgroundColor: '#eff6ff',
                              color: '#1e293b',
                              border: 'none',
                              padding: '8px 14px',
                              borderRadius: '8px',
                              cursor: 'pointer',
                              fontWeight: '600',
                              marginRight: '8px'
                            }}
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() => deletePayment(payment)}
                            style={{
                              backgroundColor: '#dc2626',
                              color: '#ffffff',
                              border: 'none',
                              padding: '8px 14px',
                              borderRadius: '8px',
                              cursor: 'pointer',
                              fontWeight: '600'
                            }}
                          >
                            Delete
                          </button>
                        </td>

                      </tr>
                    )
                  })

                )}

              </tbody>
            </table>

          </div>

        )}

        <p style={{
          marginTop: '18px',
          color: '#64748b',
          fontSize: '14px'
        }}>
          Total payment records: {payments.length}
        </p>

      </section>
    )
  }

 
// DASHBOARD
function renderDashboard() {

  // Calculate shipment statistics from backend data
  const totalShipments = shipments.length

  const inTransitCount = shipments.filter(shipment =>
    String(shipment.status || '').toLowerCase().includes('transit')
  ).length

  const deliveredCount = shipments.filter(shipment =>
    String(shipment.status || '').toLowerCase() === 'delivered'
  ).length

  const pendingCount = shipments.filter(shipment => {
    const status = String(shipment.status || '').toLowerCase()

    return (
      status === 'pending' ||
      status === 'booked' ||
      status === 'placed' ||
      status === 'awaiting dispatch'
    )
  }).length
// OTHER SHIPMENTS
const otherCount = Math.max(
  0,
  totalShipments - inTransitCount - deliveredCount - pendingCount
)

// PIE CHART DATA
const chartTotal =
  inTransitCount + deliveredCount + pendingCount + otherCount

const pieChartStyle = {
  background: chartTotal === 0
    ? '#e5e7eb'
    : `conic-gradient(
        #f59e0b 0% ${(inTransitCount / chartTotal) * 100}%,
        #16a34a ${(inTransitCount / chartTotal) * 100}% ${((inTransitCount + deliveredCount) / chartTotal) * 100}%,
        #8b5cf6 ${((inTransitCount + deliveredCount) / chartTotal) * 100}% ${((inTransitCount + deliveredCount + pendingCount) / chartTotal) * 100}%,
        #64748b ${((inTransitCount + deliveredCount + pendingCount) / chartTotal) * 100}% 100%
      )`
}

// MONTHLY SHIPMENT DATA - LAST 6 MONTHS
const monthlyShipments = Array.from({ length: 6 }, (_, index) => {
  const date = new Date()
  date.setDate(1)
  date.setMonth(date.getMonth() - (5 - index))

  const count = shipments.filter(shipment => {
    if (!shipment.shipmentDate) return false

    const shipmentDate = new Date(shipment.shipmentDate)

    return (
      shipmentDate.getMonth() === date.getMonth() &&
      shipmentDate.getFullYear() === date.getFullYear()
    )
  }).length

  return {
    month: date.toLocaleDateString('en-IN', { month: 'short' }),
    count
  }
})

const maxMonthlyCount = Math.max(
  1,
  ...monthlyShipments.map(item => item.count)
)
  // Get latest 3 shipments
  const recentShipments = [...shipments]
    .sort((a, b) =>
      new Date(b.shipmentDate || 0) - new Date(a.shipmentDate || 0)
    )
    .slice(0, 3)

  // Format shipment date
  const formatShipmentDate = (date) => {
    if (!date) return 'N/A'

    const parsedDate = new Date(date)

    if (isNaN(parsedDate.getTime())) return 'N/A'

    return parsedDate.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  }

  // Get status CSS class
  const getStatusClass = (status) => {
    const value = String(status || '').toLowerCase()

    if (value === 'delivered') return 'delivered'

    if (value.includes('transit')) return 'transit'

    return 'pending'
  }

  return (
    <>
      <section className="welcome-banner">
        <div>
          <p>LOGISTICS MANAGEMENT</p>
          <h2>Manage deliveries with confidence.</h2>
          <span>
            Monitor shipments, track deliveries and manage your operations.
          </span>
        </div>

        <div className="banner-icon">🚚</div>
      </section>

      <section className="stats-grid">

        <div className="stat-card">
          <span className="stat-icon blue">📦</span>
          <p>Total Shipments</p>
          <h2>{totalShipments.toLocaleString('en-IN')}</h2>
          <small>All registered shipments</small>
        </div>

        <div className="stat-card">
          <span className="stat-icon orange">🚚</span>
          <p>In Transit</p>
          <h2>{inTransitCount.toLocaleString('en-IN')}</h2>
          <small>Currently on the way</small>
        </div>

        <div className="stat-card">
          <span className="stat-icon green">✓</span>
          <p>Delivered</p>
          <h2>{deliveredCount.toLocaleString('en-IN')}</h2>
          <small>Successfully delivered</small>
        </div>

        <div className="stat-card">
          <span className="stat-icon purple">◷</span>
          <p>Pending</p>
          <h2>{pendingCount.toLocaleString('en-IN')}</h2>
          <small>Awaiting dispatch</small>
        </div>

      </section>

      {/* SHIPMENT ANALYTICS */}
<section className="analytics-grid">

  {/* PIE CHART */}
  <div className="content-card">
    <div className="section-heading">
      <div>
        <h2>Shipment Status Overview</h2>
        <p>Distribution of all shipments</p>
      </div>
    </div>

    <div className="pie-chart-container">

      <div
        className="pie-chart"
        style={{ background: pieChartStyle.background }}
      >
        <div className="pie-chart-center">
          <strong>{totalShipments}</strong>
          <span>Total</span>
        </div>
      </div>

      <div className="chart-legend">

        <p>
          <span className="legend-dot orange"></span>
          In Transit: <strong>{inTransitCount}</strong>
        </p>

        <p>
          <span className="legend-dot green"></span>
          Delivered: <strong>{deliveredCount}</strong>
        </p>

        <p>
          <span className="legend-dot purple"></span>
          Pending: <strong>{pendingCount}</strong>
        </p>

        <p>
          <span className="legend-dot gray"></span>
          Other: <strong>{otherCount}</strong>
        </p>

      </div>

    </div>
  </div>
  {/* MONTHLY SHIPMENTS BAR CHART */}
<div className="content-card">

  <div className="section-heading">
    <div>
      <h2>Monthly Shipments</h2>
      <p>Shipment activity over the last 6 months</p>
    </div>
  </div>

  <div className="bar-chart">

    {monthlyShipments.map((item, index) => (
      <div className="bar-item" key={`${item.month}-${index}`}>

        <strong>{item.count}</strong>

        <div className="bar-track">
          <div
            className="bar-fill"
            style={{
              height: `${(item.count / maxMonthlyCount) * 100}%`
            }}
          ></div>
        </div>

        <span>{item.month}</span>

      </div>
    ))}

  </div>

</div>

</section>

      <section className="content-card">

        <div className="section-heading">
          <div>
            <h2>Recent Shipments</h2>
            <p>Overview of your latest shipment activity</p>
          </div>

          <button
            type="button"
            className="view-button"
            onClick={() => setActiveMenu('Shipments')}
          >
            View All →
          </button>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>TRACKING ID</th>
                <th>DESTINATION</th>
                <th>SHIPMENT DATE</th>
                <th>STATUS</th>
              </tr>
            </thead>

            <tbody>
              {recentShipments.length === 0 ? (
                <tr>
                  <td colSpan="4" style={{
                    textAlign: 'center',
                    padding: '25px'
                  }}>
                    No shipments available.
                  </td>
                </tr>
              ) : (
                recentShipments.map(shipment => (
                  <tr key={shipment.id}>
                    <td>
                      <strong>{shipment.trackingNumber}</strong>
                    </td>

                    <td>{shipment.destination || 'N/A'}</td>

                    <td>
                      {formatShipmentDate(shipment.shipmentDate)}
                    </td>

                    <td>
                      <span className={`status ${getStatusClass(shipment.status)}`}>
                        {shipment.status || 'Unknown'}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </section>
    </>
  )
}

 
// WAREHOUSES PAGE
function renderWarehouses() {

  // DELETE WAREHOUSE
  async function deleteWarehouse(id) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this warehouse?'
    )

    if (!confirmDelete) return

    setWarehouseError('')
    setWarehouseMessage('')

    try {
      const response = await fetch(`${WAREHOUSE_API}/${id}`, {
        method: 'DELETE'
      })

      if (!response.ok) {
        throw new Error('Unable to delete warehouse.')
      }

      setWarehouseMessage('Warehouse deleted successfully!')
      await fetchWarehouses()

    } catch (error) {
      setWarehouseError(error.message)
    }
  }

  // EDIT WAREHOUSE
  function editWarehouse(warehouse) {
    setEditingWarehouse(warehouse)

    setWarehouseForm({
      name: warehouse.name || '',
      location: warehouse.location || '',
      capacity: warehouse.capacity ?? '',
      contact: warehouse.contact || ''
    })

    setShowWarehouseForm(true)
    setWarehouseError('')
    setWarehouseMessage('')
  }

  const filteredWarehouses = warehouses.filter(warehouse => {
    const search = warehouseSearch.toLowerCase()

    return (
      String(warehouse.name || '').toLowerCase().includes(search) ||
      String(warehouse.location || '').toLowerCase().includes(search) ||
      String(warehouse.capacity ?? '').toLowerCase().includes(search) ||
      String(warehouse.contact || '').toLowerCase().includes(search)
    )
  })

  return (
    <section className="content-card">

      <div className="section-heading">
        <div>
          <h2>Warehouse Management</h2>
          <p>View and manage your registered warehouses.</p>
        </div>

        <button
          type="button"
          className="view-button"
          onClick={() => {
            setShowWarehouseForm(!showWarehouseForm)
            setEditingWarehouse(null)
            setWarehouseError('')
            setWarehouseMessage('')

            setWarehouseForm({
              name: '',
              location: '',
              capacity: '',
              contact: ''
            })
          }}
        >
          {showWarehouseForm ? 'Cancel' : '+ Add Warehouse'}
        </button>
      </div>

      {showWarehouseForm && (
        <form
          onSubmit={addWarehouse}
          style={{
            background: '#f8fafc',
            padding: '20px',
            borderRadius: '10px',
            margin: '20px 0'
          }}
        >
          <h3>{editingWarehouse ? 'Edit Warehouse' : 'Add New Warehouse'}</h3>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '15px',
              marginTop: '15px'
            }}
          >
            <input
              type="text"
              placeholder="Warehouse Name"
              value={warehouseForm.name}
              onChange={e => setWarehouseForm({
                ...warehouseForm,
                name: e.target.value
              })}
              style={inputStyle}
              required
            />

            <input
              type="text"
              placeholder="Location"
              value={warehouseForm.location}
              onChange={e => setWarehouseForm({
                ...warehouseForm,
                location: e.target.value
              })}
              style={inputStyle}
              required
            />

            <input
              type="number"
              placeholder="Capacity"
              min="1"
              value={warehouseForm.capacity}
              onChange={e => setWarehouseForm({
                ...warehouseForm,
                capacity: e.target.value
              })}
              style={inputStyle}
              required
            />

            <input
              type="text"
              placeholder="Contact"
              value={warehouseForm.contact}
              onChange={e => setWarehouseForm({
                ...warehouseForm,
                contact: e.target.value
              })}
              style={inputStyle}
            />
          </div>

          <button
            type="submit"
            className="view-button"
            style={{ marginTop: '18px' }}
          >
            {editingWarehouse ? 'Update Warehouse' : 'Save Warehouse'}
          </button>
        </form>
      )}

      {warehouseMessage && (
        <p style={{ color: 'green', margin: '12px 0' }}>
          {warehouseMessage}
        </p>
      )}

      {warehouseError && (
        <p style={{
          color: '#c62828',
          background: '#ffebee',
          padding: '12px',
          borderRadius: '8px'
        }}>
          {warehouseError}
        </p>
      )}

      <div style={{ margin: '20px 0' }}>
        <input
          type="text"
          placeholder="Search warehouse name, location, capacity or contact..."
          value={warehouseSearch}
          onChange={e => setWarehouseSearch(e.target.value)}
          style={{ ...inputStyle, maxWidth: '450px' }}
        />
      </div>

      {warehouseLoading ? (
        <p>Loading warehouses...</p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>WAREHOUSE NAME</th>
                <th>LOCATION</th>
                <th>CAPACITY</th>
                <th>CONTACT</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredWarehouses.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{
                    textAlign: 'center',
                    padding: '25px'
                  }}>
                    No warehouses found.
                  </td>
                </tr>
              ) : (
                filteredWarehouses.map(warehouse => (
                  <tr key={warehouse.id}>
                    <td>{warehouse.id}</td>
                    <td>{warehouse.name}</td>
                    <td>{warehouse.location}</td>
                    <td>{warehouse.capacity}</td>
                    <td>{warehouse.contact || '-'}</td>

                    <td>
                      <button
                        type="button"
                        className="view-button"
                        onClick={() => editWarehouse(warehouse)}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteWarehouse(warehouse.id)}
                        style={{
                          marginLeft: '8px',
                          padding: '8px 12px',
                          background: '#dc2626',
                          color: 'white',
                          border: 'none',
                          borderRadius: '6px',
                          cursor: 'pointer'
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      <p style={{
        marginTop: '18px',
        color: '#64748b',
        fontSize: '14px'
      }}>
        Total warehouses: {warehouses.length}
      </p>

    </section>
  )
}

  // PACKAGE MANAGEMENT PAGE
  function renderPackages() {
    const filteredPackages = packages.filter(item =>
      `${item.packageType} ${item.dimensions} ${item.fragile ? 'fragile' : 'not fragile'}`
        .toLowerCase()
        .includes(packageSearch.toLowerCase())
    )

    return (
      <section className="content-card">
        <div className="section-heading">
          <div>
            <h2>Package Management</h2>
            <p>View and manage your registered packages.</p>
          </div>

          <button
            className="primary-button"
            onClick={openAddPackageForm}
          >
            + Add Package
          </button>
        </div>

        {packageMessage && (
          <p className="success-message">{packageMessage}</p>
        )}

        {packageError && (
          <p className="error-message">{packageError}</p>
        )}

        {showPackageForm && (
          <form onSubmit={savePackage} className="form-card">
            <h3>{editingPackage ? 'Edit Package' : 'Add Package'}</h3>

            <label>Package Type</label>
            <input
              type="text"
              value={packageForm.packageType}
              onChange={e =>
                setPackageForm({
                  ...packageForm,
                  packageType: e.target.value
                })
              }
              placeholder="Enter package type"
              required
            />

            <label>Dimensions</label>
            <input
              type="text"
              value={packageForm.dimensions}
              onChange={e =>
                setPackageForm({
                  ...packageForm,
                  dimensions: e.target.value
                })
              }
              placeholder="Example: 20x15x10 cm"
              required
            />

            <label>
              <input
                type="checkbox"
                checked={packageForm.fragile}
                onChange={e =>
                  setPackageForm({
                    ...packageForm,
                    fragile: e.target.checked
                  })
                }
              />
              Fragile Package
            </label>

            <div className="form-actions">
              <button type="submit" className="primary-button">
                {editingPackage ? 'Update Package' : 'Save Package'}
              </button>

              <button
                type="button"
                className="secondary-button"
                onClick={() => {
                  setShowPackageForm(false)
                  setEditingPackage(null)
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <input
          type="text"
          className="search-input"
          placeholder="Search package type or dimensions..."
          value={packageSearch}
          onChange={e => setPackageSearch(e.target.value)}
        />

        {packageLoading ? (
          <p>Loading packages...</p>
        ) : filteredPackages.length === 0 ? (
          <p>No packages found.</p>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>PACKAGE TYPE</th>
                  <th>FRAGILE</th>
                  <th>DIMENSIONS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {filteredPackages.map(item => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.packageType}</td>
                    <td>{item.fragile ? 'Yes' : 'No'}</td>
                    <td>{item.dimensions}</td>

                    <td>
                      <button
                        type="button"
                        onClick={() => openEditPackageForm(item)}
                        style={{
                          backgroundColor: '#eff6ff',
                          color: '#1e293b',
                          border: 'none',
                          padding: '8px 14px',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          fontWeight: '600',
                          marginRight: '8px'
                        }}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => deletePackage(item)}
                        style={{
                          backgroundColor: '#dc2626',
                          color: '#ffffff',
                          border: 'none',
                          padding: '8px 14px',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          fontWeight: '600'
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    )
  }

// ADMIN LOGOUT
async function handleLogout() {
  try {
    const response = await fetch('http://localhost:8080/admin/logout', {
      method: 'POST',
      credentials: 'include'
    })

    if (!response.ok) {
      throw new Error('Logout failed. Please try again.')
    }

    setIsAuthenticated(false)

  } catch (error) {
    alert(error.message)
  }
}
// DISPLAY SELECTED PAGE
function renderPage() {
  if (activeMenu === 'Dashboard') return renderDashboard()
  if (activeMenu === 'Customers') return renderCustomers()
  if (activeMenu === 'Delivery Agents') return renderAgents()
  if (activeMenu === 'Shipments') return renderShipments()
  if (activeMenu === 'Track Shipment') return renderTrackShipment()
  if (activeMenu === 'Tracking History') return renderTrackingHistory()
  if (activeMenu === 'Package Management') return renderPackages()
  if (activeMenu === 'Payments') return renderPayments()
  if (activeMenu === 'Warehouses') return renderWarehouses()

  return (
    <section className="content-card">
      <div className="section-heading">
        <div>
          <h2>{activeMenu}</h2>
          <p>Manage your {activeMenu.toLowerCase()} information.</p>
        </div>
      </div>

      <p>{activeMenu} page is ready for development.</p>
    </section>
  )
}
  // CHECK ADMIN LOGIN
if (!isAuthenticated) {
  return (
    <AdminLogin
      onLogin={() => setIsAuthenticated(true)}
    />
  )
}

// MAIN APPLICATION LAYOUT
return (
  <div className="app">
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-icon">📦</span>

        <div>
          <h2>SwiftTrack</h2>
          <p>LOGISTICS SYSTEM</p>
        </div>
      </div>

      <p className="menu-title">MAIN MENU</p>

      <nav className="navigation">
        {menuItems.map(item => (
          <a
            key={item.name}
            href="#"
            className={activeMenu === item.name ? 'active' : ''}
            onClick={event => {
              event.preventDefault()
              setActiveMenu(item.name)
            }}
          >
            {item.icon} {item.name}
          </a>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="profile">
          <div className="avatar">A</div>

          <div>
            <strong>Administrator</strong>
            <p>System Admin</p>
          </div>
        </div>
      </div>
    </aside>

    <main className="main-content">
      <header className="topbar">
        <div>
          <h1>
            {activeMenu === 'Dashboard'
              ? 'Dashboard Overview'
              : activeMenu}
          </h1>

          <p>Welcome back! Here's what's happening today.</p>
        </div>

      <div className="topbar-right">
  <span className="notification">♧</span>

  <span className="admin-label">
    Likitha Sai
  </span>

  <button
    className="logout-button"
    onClick={handleLogout}
  >
    Admin Logout
  </button>
</div>
      </header>

      {renderPage()}

      <footer>
        © 2026 SwiftTrack Logistics Management System
      </footer>
    </main>
  </div>
)

}

export default App