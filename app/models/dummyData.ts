import {
  Task,
  MoveTask,
  InboundShipment,
  Load,
  InventoryItem,
} from "@/models/types"

// Dummy data for Pickers
export const dummyTasks: Task[] = [
  {
    id: "task-1",
    title: "Pick Order #WH-2023-001",
    description: "Pick 15 items from A1-B2-C3",
    status: "in-progress",
    priority: "high",
    assignedTo: "picker-1",
    createdAt: new Date("2023-01-15"),
    updatedAt: new Date("2023-01-15"),
    items: [
      {
        id: "item-1",
        sku: "SKU-12345",
        name: "Widget A",
        quantity: 5,
        pickedQuantity: 5,
        location: "A1-B2-C3",
      },
      {
        id: "item-2",
        sku: "SKU-67890",
        name: "Widget B",
        quantity: 10,
        pickedQuantity: 7,
        location: "A1-B2-C3",
      },
    ],
  },
  {
    id: "task-2",
    title: "Pick Order #WH-2023-002",
    description: "Pick 8 items from D4-E5-F6",
    status: "pending",
    priority: "medium",
    assignedTo: "picker-1",
    createdAt: new Date("2023-01-15"),
    updatedAt: new Date("2023-01-15"),
    items: [
      {
        id: "item-3",
        sku: "SKU-54321",
        name: "Widget C",
        quantity: 8,
        pickedQuantity: 0,
        location: "D4-E5-F6",
      },
    ],
  },
  {
    id: "task-3",
    title: "Pick Order #WH-2023-003",
    description: "Pick 22 items from G7-H8-I9",
    status: "pending",
    priority: "low",
    assignedTo: "picker-2",
    createdAt: new Date("2023-01-15"),
    updatedAt: new Date("2023-01-15"),
    items: [
      {
        id: "item-4",
        sku: "SKU-98765",
        name: "Widget D",
        quantity: 12,
        pickedQuantity: 0,
        location: "G7-H8-I9",
      },
      {
        id: "item-5",
        sku: "SKU-11111",
        name: "Widget E",
        quantity: 10,
        pickedQuantity: 0,
        location: "G7-H8-I9",
      },
    ],
  },
]

// Dummy data for Forklift operators
export const dummyMoveTasks: MoveTask[] = [
  {
    id: "move-1",
    title: "Move Pallets to Zone B",
    description: "Move 25 pallets from Zone A to Zone B",
    status: "in-progress",
    priority: "high",
    assignedTo: "forklift-1",
    fromLocation: "Zone A",
    toLocation: "Zone B",
    items: [
      {
        id: "move-item-1",
        type: "pallet",
        quantity: 25,
        movedQuantity: 20,
      },
    ],
  },
  {
    id: "move-2",
    title: "Move Bins to Zone D",
    description: "Move 12 bins from Zone C to Zone D",
    status: "pending",
    priority: "medium",
    assignedTo: "forklift-1",
    fromLocation: "Zone C",
    toLocation: "Zone D",
    items: [
      {
        id: "move-item-2",
        type: "bin",
        quantity: 12,
        movedQuantity: 0,
      },
    ],
  },
]

// Dummy data for Receiving clerks
export const dummyInboundShipments: InboundShipment[] = [
  {
    id: "shipment-1",
    asn: "ASN-2023-001",
    supplier: "ABC Supplier Co.",
    status: "in-progress",
    expectedItems: 150,
    receivedItems: 120,
    arrivalDate: new Date("2023-01-15"),
    items: [
      {
        id: "shipment-item-1",
        sku: "SKU-12345",
        name: "Widget A",
        expectedQuantity: 50,
        receivedQuantity: 50,
      },
      {
        id: "shipment-item-2",
        sku: "SKU-67890",
        name: "Widget B",
        expectedQuantity: 100,
        receivedQuantity: 70,
      },
    ],
  },
  {
    id: "shipment-2",
    asn: "ASN-2023-002",
    supplier: "XYZ Manufacturing Inc.",
    status: "pending",
    expectedItems: 85,
    receivedItems: 0,
    arrivalDate: new Date("2023-01-15"),
    items: [
      {
        id: "shipment-item-3",
        sku: "SKU-54321",
        name: "Widget C",
        expectedQuantity: 85,
        receivedQuantity: 0,
      },
    ],
  },
]

// Dummy data for Shipping coordinators
export const dummyLoads: Load[] = [
  {
    id: "load-1",
    truckId: "T-12345",
    driver: "John D.",
    destination: "New York Distribution Center",
    status: "loading",
    totalOrders: 42,
    loadedOrders: 35,
    items: [
      {
        id: "load-item-1",
        orderId: "ORDER-001",
        status: "loaded",
      },
      {
        id: "load-item-2",
        orderId: "ORDER-002",
        status: "pending",
      },
    ],
  },
  {
    id: "load-2",
    truckId: "T-67890",
    driver: "Sarah M.",
    destination: "Chicago Regional Hub",
    status: "pending",
    totalOrders: 28,
    loadedOrders: 0,
    items: [
      {
        id: "load-item-3",
        orderId: "ORDER-003",
        status: "pending",
      },
    ],
  },
]

// Dummy data for Inventory clerks
export const dummyInventoryItems: InventoryItem[] = [
  {
    id: "inv-1",
    sku: "SKU-12345",
    name: "Widget A",
    description: "Standard size widget",
    location: "A1-B2-C3",
    expectedQuantity: 120,
    actualQuantity: 115,
    lastCounted: new Date("2023-01-12"),
    category: "Widgets",
  },
  {
    id: "inv-2",
    sku: "SKU-67890",
    name: "Widget B",
    description: "Large size widget",
    location: "D4-E5-F6",
    expectedQuantity: 85,
    actualQuantity: 85,
    lastCounted: new Date("2023-01-14"),
    category: "Widgets",
  },
  {
    id: "inv-3",
    sku: "SKU-54321",
    name: "Widget C",
    description: "Small size widget",
    location: "G7-H8-I9",
    expectedQuantity: 200,
    actualQuantity: 0,
    lastCounted: new Date("2023-01-10"),
    category: "Widgets",
  },
]