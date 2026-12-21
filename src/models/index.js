const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

// 1. User
const User = sequelize.define('User', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  name: { type: DataTypes.STRING(100), allowNull: false },
  email: { type: DataTypes.STRING(150), allowNull: false, unique: true },
  password_hash: { type: DataTypes.STRING(255), allowNull: false },
  role: { type: DataTypes.ENUM('admin', 'tailor'), allowNull: false, defaultValue: 'tailor' }
}, {
  tableName: 'users',
  underscored: true,
  timestamps: true
});

// 2. RefreshToken
const RefreshToken = sequelize.define('RefreshToken', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  user_id: { type: DataTypes.UUID, allowNull: false },
  token_hash: { type: DataTypes.STRING(255), allowNull: false, unique: true },
  expires_at: { type: DataTypes.DATE, allowNull: false },
  revoked_at: { type: DataTypes.DATE, allowNull: true }
}, {
  tableName: 'refresh_tokens',
  underscored: true,
  timestamps: true,
  updatedAt: false
});

// 3. Customer
const Customer = sequelize.define('Customer', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  name: { type: DataTypes.STRING(100), allowNull: false },
  phone: { type: DataTypes.STRING(20), allowNull: false, unique: true },
  address: { type: DataTypes.STRING(255), allowNull: true }
}, {
  tableName: 'customers',
  underscored: true,
  timestamps: true
});

// 4. GarmentModel
const GarmentModel = sequelize.define('GarmentModel', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  name: { type: DataTypes.STRING(100), allowNull: false },
  category: { type: DataTypes.STRING(50), allowNull: false },
  base_price: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: true },
  image_url: { type: DataTypes.STRING(255), allowNull: true }
}, {
  tableName: 'garment_models',
  underscored: true,
  timestamps: true
});

// 5. Order
const Order = sequelize.define('Order', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  user_id: { type: DataTypes.UUID, allowNull: true },
  customer_id: { type: DataTypes.UUID, allowNull: false },
  model_id: { type: DataTypes.UUID, allowNull: false },
  chest: { type: DataTypes.DECIMAL(6, 2), allowNull: true },
  waist: { type: DataTypes.DECIMAL(6, 2), allowNull: true },
  hip: { type: DataTypes.DECIMAL(6, 2), allowNull: true },
  shoulder: { type: DataTypes.DECIMAL(6, 2), allowNull: true },
  length: { type: DataTypes.DECIMAL(6, 2), allowNull: true },
  price: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
  due_date: { type: DataTypes.DATEONLY, allowNull: true },
  status: { type: DataTypes.STRING(30), allowNull: false, defaultValue: 'Proses' },
  notes: { type: DataTypes.TEXT, allowNull: true }
}, {
  tableName: 'orders',
  underscored: true,
  timestamps: true
});

// 6. Fitting
const Fitting = sequelize.define('Fitting', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  order_id: { type: DataTypes.UUID, allowNull: false },
  fitting_date: { type: DataTypes.DATE, allowNull: false },
  status: { type: DataTypes.STRING(30), allowNull: false, defaultValue: 'Terjadwal' },
  notes: { type: DataTypes.TEXT, allowNull: true }
}, {
  tableName: 'fittings',
  underscored: true,
  timestamps: true
});

// --- Relasi Antartabel ---
User.hasMany(RefreshToken, { foreignKey: 'user_id', onDelete: 'CASCADE' });
RefreshToken.belongsTo(User, { foreignKey: 'user_id' });

User.hasMany(Order, { foreignKey: 'user_id', onDelete: 'SET NULL' });
Order.belongsTo(User, { foreignKey: 'user_id', as: 'tailor' });

Customer.hasMany(Order, { foreignKey: 'customer_id', onDelete: 'RESTRICT' });
Order.belongsTo(Customer, { foreignKey: 'customer_id', as: 'customer' });

GarmentModel.hasMany(Order, { foreignKey: 'model_id', onDelete: 'RESTRICT' });
Order.belongsTo(GarmentModel, { foreignKey: 'model_id', as: 'garmentModel' });

Order.hasMany(Fitting, { foreignKey: 'order_id', onDelete: 'CASCADE', as: 'fittings' });
Fitting.belongsTo(Order, { foreignKey: 'order_id', as: 'order' });

module.exports = {
  sequelize,
  User,
  RefreshToken,
  Customer,
  GarmentModel,
  Order,
  Fitting
};