import Realm from "realm"
import {
  TaskSchema,
  MoveTaskSchema,
  InboundShipmentSchema,
  LoadSchema,
  InventoryItemSchema,
} from "@/models/realmSchemas"

class RealmService {
  private realm: Realm | null = null

  async initialize() {
    try {
      this.realm = await Realm.open({
        schema: [
          TaskSchema,
          MoveTaskSchema,
          InboundShipmentSchema,
          LoadSchema,
          InventoryItemSchema,
        ],
        schemaVersion: 1,
      })
      console.log("Realm database initialized successfully")
    } catch (error) {
      console.error("Failed to initialize Realm database:", error)
      throw error
    }
  }

  getRealm() {
    if (!this.realm) {
      throw new Error("Realm database not initialized")
    }
    return this.realm
  }

  // Task methods
  async saveTasks(tasks: any[]) {
    if (!this.realm) return

    try {
      this.realm.write(() => {
        tasks.forEach(task => {
          this.realm!.create("Task", task, Realm.UpdateMode.Modified)
        })
      })
    } catch (error) {
      console.error("Failed to save tasks:", error)
    }
  }

  async getTasks() {
    if (!this.realm) return []

    try {
      const tasks = this.realm.objects("Task")
      return JSON.parse(JSON.stringify(tasks))
    } catch (error) {
      console.error("Failed to get tasks:", error)
      return []
    }
  }

  // Move task methods
  async saveMoveTasks(moveTasks: any[]) {
    if (!this.realm) return

    try {
      this.realm.write(() => {
        moveTasks.forEach(task => {
          this.realm!.create("MoveTask", task, Realm.UpdateMode.Modified)
        })
      })
    } catch (error) {
      console.error("Failed to save move tasks:", error)
    }
  }

  async getMoveTasks() {
    if (!this.realm) return []

    try {
      const tasks = this.realm.objects("MoveTask")
      return JSON.parse(JSON.stringify(tasks))
    } catch (error) {
      console.error("Failed to get move tasks:", error)
      return []
    }
  }

  // Inbound shipment methods
  async saveInboundShipments(shipments: any[]) {
    if (!this.realm) return

    try {
      this.realm.write(() => {
        shipments.forEach(shipment => {
          this.realm!.create("InboundShipment", shipment, Realm.UpdateMode.Modified)
        })
      })
    } catch (error) {
      console.error("Failed to save inbound shipments:", error)
    }
  }

  async getInboundShipments() {
    if (!this.realm) return []

    try {
      const shipments = this.realm.objects("InboundShipment")
      return JSON.parse(JSON.stringify(shipments))
    } catch (error) {
      console.error("Failed to get inbound shipments:", error)
      return []
    }
  }

  // Load methods
  async saveLoads(loads: any[]) {
    if (!this.realm) return

    try {
      this.realm.write(() => {
        loads.forEach(load => {
          this.realm!.create("Load", load, Realm.UpdateMode.Modified)
        })
      })
    } catch (error) {
      console.error("Failed to save loads:", error)
    }
  }

  async getLoads() {
    if (!this.realm) return []

    try {
      const loads = this.realm.objects("Load")
      return JSON.parse(JSON.stringify(loads))
    } catch (error) {
      console.error("Failed to get loads:", error)
      return []
    }
  }

  // Inventory methods
  async saveInventoryItems(items: any[]) {
    if (!this.realm) return

    try {
      this.realm.write(() => {
        items.forEach(item => {
          this.realm!.create("InventoryItem", item, Realm.UpdateMode.Modified)
        })
      })
    } catch (error) {
      console.error("Failed to save inventory items:", error)
    }
  }

  async getInventoryItems() {
    if (!this.realm) return []

    try {
      const items = this.realm.objects("InventoryItem")
      return JSON.parse(JSON.stringify(items))
    } catch (error) {
      console.error("Failed to get inventory items:", error)
      return []
    }
  }

  // Close the database
  close() {
    if (this.realm) {
      this.realm.close()
      this.realm = null
    }
  }
}

export const realmService = new RealmService()