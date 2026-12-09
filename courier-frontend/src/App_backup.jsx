
import { useEffect, useState } from 'react'
import './App.css'

const CUSTOMER_API = 'http://localhost:8080/customers'
const AGENT_API = 'http://localhost:8080/deliveryAgents'
const SHIPMENT_API = 'http://localhost:8080/shipments'
const TRACKING_HISTORY_API = 'http://localhost:8080/trackingHistory'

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
  const [customerForm, setCustomerForm] = useState({
    name: '',
    address: '',
    contact: '',
    email: ''
  })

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
    agentId: ''
  }

  const [shipmentForm, setShipmentForm] = useState(emptyShipmentForm)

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

  const menuItems = [
    { name: 'Dashboard', icon: '▦' },
    { name: 'Shipments', icon: '📦' },
    { name: 'Track Shipment', icon: '⌖' },
    { name: 'Customers', icon: '♙' },
    { name: 'Delivery Agents', icon: '♧' },
    { name: 'Payments', icon: '▤' },
    { name: 'Warehouses', icon: '▣' },
    { name: 'Tracking History', icon: '◷' }
  ]

  // CUSTOMER FUNCTIONS
  async function fetchCustomers() {
    setCustomerLoading(true)
    setCustomerError('')

    try {
      const response = await fetch(CUSTOMER_API)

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

    const isEditing = editingCustomer !== null
    const url = isEditing
      ? `${CUSTOMER_API}/${editingCustomer.id}`
      : CUSTOMER_API

    try {
      const response = await fetch(url, {
        method: isEditing ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(customerForm)
      })

      if (!response.ok) {
        throw new Error(
          await response.text() || `Request failed: ${response.status}`
        )
      }

      setShowCustomerForm(false)
      setEditingCustomer(null)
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
        { method: 'DELETE' }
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
      const response = await fetch(AGENT_API)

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
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(agentData)
      })

      if (!response.ok) {
        throw new Error(
          await response.text() || `Request failed: ${response.status}`
        )
      }

      setShowAgentForm(false)
      setEditingAgent(null)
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
        { method: 'DELETE' }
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
  async function fetchShipments() {
    setShipmentLoading(true)
    setShipmentError('')

    try {
      const response = await fetch(SHIPMENT_API)

      if (!response.ok) {
        throw new Error(`Unable to load shipments. Status: ${response.status}`)
      }

      setShipments(await response.json())
    } catch (err) {
      setShipmentError(err.message || 'Unable to connect to backend.')
    } finally {
      setShipmentLoading(false)
    }
  }

  function openAddShipmentForm() {
    setShipmentForm(emptyShipmentForm)
    setShipmentError('')
    setShowShipmentForm(true)
    fetchCustomers()
    fetchAgents()
  }

  function handleShipmentInput(event) {
    const { name, value } = event.target

    setShipmentForm(previous => ({
      ...previous,
      [name]: value
    }))
  }

  async function saveShipment(event) {
    event.preventDefault()
    setShipmentError('')

    if (!shipmentForm.customerId) {
      setShipmentError('Please select a customer.')
      return
    }

    setShipmentSaving(true)

    const shipmentData = {
      trackingNumber: shipmentForm.trackingNumber.trim(),
      source: shipmentForm.source.trim(),
      destination: shipmentForm.destination.trim(),
      weight: Number(shipmentForm.weight),
      shipmentDate: shipmentForm.shipmentDate,
      deliveryDate: shipmentForm.deliveryDate,
      status: shipmentForm.status,
      customer: {
        id: Number(shipmentForm.customerId)
      },
      deliveryAgent: shipmentForm.agentId
        ? { id: Number(shipmentForm.agentId) }
        : null
    }

    try {
      const response = await fetch(SHIPMENT_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(shipmentData)
      })

      if (!response.ok) {
        const message = await response.text()
        throw new Error(
          message || `Unable to save shipment. Status: ${response.status}`
        )
      }

      setShowShipmentForm(false)
      setShipmentForm(emptyShipmentForm)
      await fetchShipments()
    } catch (err) {
      setShipmentError(err.message || 'Unable to save shipment.')
    } finally {
      setShipmentSaving(false)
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
      const response = await fetch(SHIPMENT_API)

      if (!response.ok) {
        throw new Error(`Unable to fetch shipment. Status: ${response.status}`)
      }

      const data = await response.json()

      const found = data.find(
        shipment =>
          String(shipment.trackingNumber || '').toLowerCase() ===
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
      const response = await fetch(TRACKING_HISTORY_API)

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

  // LOAD DATA WHEN OPENING A PAGE
  useEffect(() => {
    if (activeMenu === 'Customers') fetchCustomers()
    if (activeMenu === 'Delivery Agents') fetchAgents()
    if (activeMenu === 'Shipments') fetchShipments()
    if (activeMenu === 'Tracking History') fetchTrackingHistory()
  }, [activeMenu])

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
                      <button type="button" onClick={() => openEditCustomerForm(customer)}>
                        Edit
                      </button>{' '}
                      <button type="button" onClick={() => deleteCustomer(customer)}>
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
                  value={customerForm.contact}
                  onChange={e => setCustomerForm({ ...customerForm, contact: e.target.value })}
                  required
                  style={inputStyle}
                />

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
                      <button type="button" onClick={() => openEditAgentForm(agent)}>
                        Edit
                      </button>{' '}
                      <button type="button" onClick={() => deleteAgent(agent)}>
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
                  value={agentForm.contact}
                  onChange={handleAgentInput}
                  required
                  style={inputStyle}
                  placeholder="Enter contact number"
                />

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
                </tr>
              </thead>

              <tbody>
                {filteredShipments.length === 0 ? (
                  <tr>
                    <td colSpan="13" style={{ textAlign: 'center', padding: '25px' }}>
                      No shipments found.
                    </td>
                  </tr>
                ) : filteredShipments.map(shipment => (
                  <tr key={shipment.id}>
                    <td>{shipment.id}</td>
                    <td><strong>{shipment.trackingNumber}</strong></td>
                    <td>{shipment.source}</td>
                    <td>{shipment.destination}</td>
                    <td>{shipment.customer?.name || 'Not Assigned'}</td>
                    <td>{shipment.deliveryAgent?.name || 'Not Assigned'}</td>
                    <td>{shipment.weight} kg</td>
                    <td>{shipment.shipmentDate}</td>
                    <td>{shipment.deliveryDate}</td>
                    <td>{shipment.status}</td>
                    <td>{shipment.packageEntry?.packageType || 'Not Assigned'}</td>
                    <td>
                      {shipment.payment
                        ? `${shipment.payment.amount} (${shipment.payment.paymentStatus})`
                        : 'Not Assigned'}
                    </td>
                    <td>{shipment.warehouse?.name || 'Not Assigned'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <p style={{ marginTop: '18px', color: '#64748b', fontSize: '14px' }}>
          Total shipments: {shipments.length}
        </p>

        {showShipmentForm && (
          <div style={overlayStyle}>
            <div style={modalStyle}>
              <h2>Add New Shipment</h2>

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
                >
                  <option value="">Not Assigned</option>

                  {agents.map(agent => (
                    <option key={agent.id} value={agent.id}>
                      {agent.name} (ID: {agent.id})
                    </option>
                  ))}
                </select>

                {shipmentError && (
                  <p style={{ color: '#c62828' }}>{shipmentError}</p>
                )}

                <div style={actionsStyle}>
                  <button
                    type="button"
                    onClick={() => setShowShipmentForm(false)}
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
                    {shipmentSaving ? 'Saving...' : 'Save Shipment'}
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

            <hr style={{
              margin: '20px 0',
              border: '0',
              borderTop: '1px solid #dbe2ea'
            }} />

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '20px'
            }}>
              <div>
                <p style={{ color: '#64748b' }}>SOURCE</p>
                <strong>{trackedShipment.source || 'Not Available'}</strong>
              </div>

              <div>
                <p style={{ color: '#64748b' }}>DESTINATION</p>
                <strong>{trackedShipment.destination || 'Not Available'}</strong>
              </div>

              <div>
                <p style={{ color: '#64748b' }}>CUSTOMER</p>
                <strong>{trackedShipment.customer?.name || 'Not Assigned'}</strong>
              </div>

              <div>
                <p style={{ color: '#64748b' }}>DELIVERY AGENT</p>
                <strong>{trackedShipment.deliveryAgent?.name || 'Not Assigned'}</strong>
              </div>

              <div>
                <p style={{ color: '#64748b' }}>WEIGHT</p>
                <strong>{trackedShipment.weight} kg</strong>
              </div>

              <div>
                <p style={{ color: '#64748b' }}>SHIPMENT DATE</p>
                <strong>{trackedShipment.shipmentDate}</strong>
              </div>

              <div>
                <p style={{ color: '#64748b' }}>EXPECTED DELIVERY</p>
                <strong>{trackedShipment.deliveryDate}</strong>
              </div>

              <div>
                <p style={{ color: '#64748b' }}>PACKAGE</p>
                <strong>{trackedShipment.packageEntry?.packageType || 'Not Assigned'}</strong>
              </div>

              <div>
                <p style={{ color: '#64748b' }}>PAYMENT</p>
                <strong>
                  {trackedShipment.payment
                    ? `${trackedShipment.payment.amount} (${trackedShipment.payment.paymentStatus})`
                    : 'Not Assigned'}
                </strong>
              </div>

              <div>
                <p style={{ color: '#64748b' }}>WAREHOUSE</p>
                <strong>{trackedShipment.warehouse?.name || 'Not Assigned'}</strong>
              </div>
            </div>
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

  // DASHBOARD
  function renderDashboard() {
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
            <h2>1,248</h2>
            <small>All registered shipments</small>
          </div>

          <div className="stat-card">
            <span className="stat-icon orange">🚚</span>
            <p>In Transit</p>
            <h2>286</h2>
            <small>Currently on the way</small>
          </div>

          <div className="stat-card">
            <span className="stat-icon green">✓</span>
            <p>Delivered</p>
            <h2>892</h2>
            <small>Successfully delivered</small>
          </div>

          <div className="stat-card">
            <span className="stat-icon purple">◷</span>
            <p>Pending</p>
            <h2>70</h2>
            <small>Awaiting dispatch</small>
          </div>
        </section>

        <section className="content-card">
          <div className="section-heading">
            <div>
              <h2>Recent Shipments</h2>
              <p>Overview of your latest shipment activity</p>
            </div>

            <button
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
                <tr>
                  <td>TRK1001</td>
                  <td>Bengaluru</td>
                  <td>29 Oct 2026</td>
                  <td><span className="status transit">In Transit</span></td>
                </tr>

                <tr>
                  <td>TRK1002</td>
                  <td>Hyderabad</td>
                  <td>28 Oct 2026</td>
                  <td><span className="status delivered">Delivered</span></td>
                </tr>

                <tr>
                  <td>TRK1003</td>
                  <td>Chennai</td>
                  <td>27 Oct 2026</td>
                  <td><span className="status pending">Pending</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </>
    )
  }

  // DISPLAY SELECTED PAGE
  function renderPage() {
    if (activeMenu === 'Dashboard') return renderDashboard()
    if (activeMenu === 'Customers') return renderCustomers()
    if (activeMenu === 'Delivery Agents') return renderAgents()
    if (activeMenu === 'Shipments') return renderShipments()
    if (activeMenu === 'Track Shipment') return renderTrackShipment()
    if (activeMenu === 'Tracking History') return renderTrackingHistory()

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
            <span className="admin-label">Admin</span>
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
