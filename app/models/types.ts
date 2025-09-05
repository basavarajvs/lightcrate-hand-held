// Task model for Pickers
export interface Task {
  id: string
  title: string
  description: string
  status: "pending" | "in-progress" | "completed"
  priority: "low" | "medium" | "high"
  assignedTo: string
  createdAt: Date
  updatedAt: Date
  items: TaskItem[]
}

export interface TaskItem {
  id: string
  sku: string
  name: string
  quantity: number
  pickedQuantity: number
  location: string
}

// Move task model for Forklift operators
export interface MoveTask {
  id: string
  title: string
  description: string
  status: "pending" | "in-progress" | "completed"
  priority: "low" | "medium" | "high"
  assignedTo: string
  fromLocation: string
  toLocation: string
  items: MoveItem[]
}

export interface MoveItem {
  id: string
  type: "pallet" | "bin"
  quantity: number
  movedQuantity: number
}

// Inbound shipment model for Receiving clerks
export interface InboundShipment {
  id: string
  asn: string // Advanced Shipping Notice
  supplier: string
  status: "pending" | "in-progress" | "completed"
  expectedItems: number
  receivedItems: number
  arrivalDate: Date
  items: ShipmentItem[]
}

export interface ShipmentItem {
  id: string
  sku: string
  name: string
  expectedQuantity: number
  receivedQuantity: number
}

// Load model for Shipping coordinators
export interface Load {
  id: string
  truckId: string
  driver: string
  destination: string
  status: "pending" | "loading" | "loaded" | "shipped"
  totalOrders: number
  loadedOrders: number
  items: LoadItem[]
}

export interface LoadItem {
  id: string
  orderId: string
  status: "pending" | "loaded"
}

// Inventory item model for Inventory clerks
export interface InventoryItem {
  id: string
  sku: string
  name: string
  description: string
  location: string
  expectedQuantity: number
  actualQuantity: number
  lastCounted: Date
  category: string
}