import Realm from "realm"

// Define schemas for our data models
export class TaskItemSchema extends Realm.Object<TaskItemSchema> {
  _id!: string
  sku!: string
  name!: string
  quantity!: number
  pickedQuantity!: number
  location!: string

  static schema: Realm.ObjectSchema = {
    name: "TaskItem",
    embedded: true,
    properties: {
      _id: "string",
      sku: "string",
      name: "string",
      quantity: "int",
      pickedQuantity: "int",
      location: "string",
    },
  }
}

export class TaskSchema extends Realm.Object<TaskSchema> {
  _id!: string
  title!: string
  description!: string
  status!: string
  priority!: string
  assignedTo!: string
  createdAt!: Date
  updatedAt!: Date
  items!: TaskItemSchema[]

  static schema: Realm.ObjectSchema = {
    name: "Task",
    primaryKey: "_id",
    properties: {
      _id: "string",
      title: "string",
      description: "string",
      status: "string",
      priority: "string",
      assignedTo: "string",
      createdAt: "date",
      updatedAt: "date",
      items: "TaskItem[]",
    },
  }
}

export class MoveItemSchema extends Realm.Object<MoveItemSchema> {
  _id!: string
  type!: string
  quantity!: number
  movedQuantity!: number

  static schema: Realm.ObjectSchema = {
    name: "MoveItem",
    embedded: true,
    properties: {
      _id: "string",
      type: "string",
      quantity: "int",
      movedQuantity: "int",
    },
  }
}

export class MoveTaskSchema extends Realm.Object<MoveTaskSchema> {
  _id!: string
  title!: string
  description!: string
  status!: string
  priority!: string
  assignedTo!: string
  fromLocation!: string
  toLocation!: string
  items!: MoveItemSchema[]

  static schema: Realm.ObjectSchema = {
    name: "MoveTask",
    primaryKey: "_id",
    properties: {
      _id: "string",
      title: "string",
      description: "string",
      status: "string",
      priority: "string",
      assignedTo: "string",
      fromLocation: "string",
      toLocation: "string",
      items: "MoveItem[]",
    },
  }
}

export class ShipmentItemSchema extends Realm.Object<ShipmentItemSchema> {
  _id!: string
  sku!: string
  name!: string
  expectedQuantity!: number
  receivedQuantity!: number

  static schema: Realm.ObjectSchema = {
    name: "ShipmentItem",
    embedded: true,
    properties: {
      _id: "string",
      sku: "string",
      name: "string",
      expectedQuantity: "int",
      receivedQuantity: "int",
    },
  }
}

export class InboundShipmentSchema extends Realm.Object<InboundShipmentSchema> {
  _id!: string
  asn!: string
  supplier!: string
  status!: string
  expectedItems!: number
  receivedItems!: number
  arrivalDate!: Date
  items!: ShipmentItemSchema[]

  static schema: Realm.ObjectSchema = {
    name: "InboundShipment",
    primaryKey: "_id",
    properties: {
      _id: "string",
      asn: "string",
      supplier: "string",
      status: "string",
      expectedItems: "int",
      receivedItems: "int",
      arrivalDate: "date",
      items: "ShipmentItem[]",
    },
  }
}

export class LoadItemSchema extends Realm.Object<LoadItemSchema> {
  _id!: string
  orderId!: string
  status!: string

  static schema: Realm.ObjectSchema = {
    name: "LoadItem",
    embedded: true,
    properties: {
      _id: "string",
      orderId: "string",
      status: "string",
    },
  }
}

export class LoadSchema extends Realm.Object<LoadSchema> {
  _id!: string
  truckId!: string
  driver!: string
  destination!: string
  status!: string
  totalOrders!: number
  loadedOrders!: number
  items!: LoadItemSchema[]

  static schema: Realm.ObjectSchema = {
    name: "Load",
    primaryKey: "_id",
    properties: {
      _id: "string",
      truckId: "string",
      driver: "string",
      destination: "string",
      status: "string",
      totalOrders: "int",
      loadedOrders: "int",
      items: "LoadItem[]",
    },
  }
}

export class InventoryItemSchema extends Realm.Object<InventoryItemSchema> {
  _id!: string
  sku!: string
  name!: string
  description!: string
  location!: string
  expectedQuantity!: number
  actualQuantity!: number
  lastCounted!: Date
  category!: string

  static schema: Realm.ObjectSchema = {
    name: "InventoryItem",
    primaryKey: "_id",
    properties: {
      _id: "string",
      sku: "string",
      name: "string",
      description: "string",
      location: "string",
      expectedQuantity: "int",
      actualQuantity: "int",
      lastCounted: "date",
      category: "string",
    },
  }
}