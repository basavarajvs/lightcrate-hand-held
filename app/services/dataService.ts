import {
  Task,
  MoveTask,
  InboundShipment,
  Load,
  InventoryItem,
} from "@/models/types"
import {
  dummyTasks,
  dummyMoveTasks,
  dummyInboundShipments,
  dummyLoads,
  dummyInventoryItems,
} from "@/models/dummyData"

class DataService {
  // Task methods for Pickers
  async getTasksForUser(userId: string): Promise<Task[]> {
    // In a real app, this would filter by userId
    return dummyTasks
  }

  async getTaskById(id: string): Promise<Task | undefined> {
    return dummyTasks.find(task => task.id === id)
  }

  async updateTask(task: Task): Promise<Task> {
    // In a real app, this would update the task in the database
    return task
  }

  // Move task methods for Forklift operators
  async getMoveTasksForUser(userId: string): Promise<MoveTask[]> {
    // In a real app, this would filter by userId
    return dummyMoveTasks
  }

  async getMoveTaskById(id: string): Promise<MoveTask | undefined> {
    return dummyMoveTasks.find(task => task.id === id)
  }

  async updateMoveTask(task: MoveTask): Promise<MoveTask> {
    // In a real app, this would update the task in the database
    return task
  }

  // Inbound shipment methods for Receiving clerks
  async getInboundShipments(): Promise<InboundShipment[]> {
    return dummyInboundShipments
  }

  async getInboundShipmentById(id: string): Promise<InboundShipment | undefined> {
    return dummyInboundShipments.find(shipment => shipment.id === id)
  }

  async updateInboundShipment(shipment: InboundShipment): Promise<InboundShipment> {
    // In a real app, this would update the shipment in the database
    return shipment
  }

  // Load methods for Shipping coordinators
  async getLoads(): Promise<Load[]> {
    return dummyLoads
  }

  async getLoadById(id: string): Promise<Load | undefined> {
    return dummyLoads.find(load => load.id === id)
  }

  async updateLoad(load: Load): Promise<Load> {
    // In a real app, this would update the load in the database
    return load
  }

  // Inventory methods for Inventory clerks
  async getInventoryItems(): Promise<InventoryItem[]> {
    return dummyInventoryItems
  }

  async getInventoryItemById(id: string): Promise<InventoryItem | undefined> {
    return dummyInventoryItems.find(item => item.id === id)
  }

  async getInventoryItemBySKU(sku: string): Promise<InventoryItem | undefined> {
    return dummyInventoryItems.find(item => item.sku === sku)
  }

  async updateInventoryItem(item: InventoryItem): Promise<InventoryItem> {
    // In a real app, this would update the item in the database
    return item
  }
}

export const dataService = new DataService()