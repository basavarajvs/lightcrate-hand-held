# LightMobi - Warehouse Management System (WMS)

## Project Overview

LightMobi is a mobile application for warehouse management built with React Native and the Ignite boilerplate. The app is designed for Android devices and provides role-based functionality for different warehouse personnel.

## Features Implemented

### 1. Role-Based Navigation
- **Picker**: Task list and barcode scanning for pick tickets
- **Forklift Operator**: Move tasks and location scanning
- **Receiving Clerk**: Inbound shipment visibility and receiving
- **Shipping Coordinator**: Scan-to-load functionality and order staging
- **Inventory Clerk**: Cycle counting and stock lookup

### 2. Core Functionality
- Authentication flow with role-based access
- Barcode scanning placeholder (integrated with Vision Camera)
- Offline-first storage using Realm database
- Dummy data for all MVP features
- Custom UI components with large touch targets
- Consistent bottom-tab navigation

### 3. Technical Implementation
- React Native with Ignite boilerplate
- React Navigation for screen flows
- Redux Toolkit state management
- React Native Vision Camera for barcode scanning
- Realm for offline storage with sync capability
- Custom SVG icons for each role
- Responsive UI with large buttons and clear visual hierarchy

## Project Structure

```
LightMobi/
├── app/
│   ├── components/          # Reusable UI components
│   ├── context/             # Authentication context
│   ├── models/              # Data models and schemas
│   ├── navigators/          # App navigation setup
│   ├── screens/             # Role-based screens
│   ├── services/            # Data and storage services
│   └── ...
├── assets/
│   ├── icons/
│   │   └── wms/            # Custom SVG icons for WMS
│   └── ...
└── ...
```

## Screens Implemented

### Picker Screens
- `TaskListScreen` - View and manage pick tickets

### Forklift Screens
- `MoveTasksScreen` - View and manage move tasks

### Receiving Screens
- `InboundShipmentsScreen` - View inbound shipments

### Shipping Screens
- `ScanToLoadScreen` - Load validation and order staging

### Inventory Screens
- `CycleCountScreen` - Inventory cycle counting

## How to Run the Application

1. Navigate to the project directory:
   ```
   cd LightMobi
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm start
   ```

4. To run on Android:
   ```
   npm run android
   ```

## Next Steps for Full Implementation

1. **Integrate actual barcode scanning**:
   - Replace placeholder scanner with real Vision Camera implementation
   - Add proper camera permissions handling

2. **Implement backend API integration**:
   - Connect to warehouse management system APIs
   - Implement real authentication flow

3. **Enhance offline capabilities**:
   - Implement sync functionality with backend
   - Add conflict resolution for offline data

4. **Add advanced features**:
   - Push notifications for new tasks
   - Pick path optimization
   - Real-time navigation for forklift operators
   - Photo capture for damage reporting

5. **Implement role-based access control**:
   - Create separate navigators for each role
   - Implement proper authorization checks

6. **Add comprehensive testing**:
   - Unit tests for components and services
   - Integration tests for navigation flows
   - End-to-end tests for critical workflows

## Technologies Used

- **React Native**: Mobile app framework
- **Ignite Boilerplate**: Project starter with best practices
- **React Navigation**: Navigation library
- **Redux Toolkit**: State management
- **React Native Vision Camera**: Barcode scanning
- **Realm**: Offline storage
- **React Native SVG**: Custom icon rendering

This project provides a solid foundation for a warehouse management mobile application with all the core features needed for day-to-day warehouse operations.