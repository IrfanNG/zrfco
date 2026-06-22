/**
 * @typedef {Object} Product
 * @property {string} id
 * @property {string} name
 * @property {string} category
 * @property {string} description
 * @property {number} price
 * @property {string} image
 * @property {boolean} inStock
 * @property {boolean} bestSeller
 * @property {'single'|'bundle'} type
 * @property {string[]} bundleItems
 */

/**
 * @typedef {'ALL PRODUCTS'|'Growth & Performance'|'Recovery & Repair'|'Cognitive Research'|'Wellness Research'|'BUNDLES'} Category
 */

/**
 * @typedef {Object} CartItem
 * @property {Product} product
 * @property {number} quantity
 */

/**
 * @typedef {Object} ShippingMethod
 * @property {string} id
 * @property {string} name
 * @property {number} rate
 * @property {string} estimate
 */

/**
 * @typedef {Object} CheckoutForm
 * @property {string} name
 * @property {string} email
 * @property {string} phone
 * @property {string} address
 * @property {string} city
 * @property {string} state
 * @property {string} postcode
 * @property {string} shippingMethod
 * @property {string} paymentMethod
 */

/**
 * @typedef {Object} DemoOrder
 * @property {string} orderId
 * @property {CheckoutForm} customer
 * @property {CartItem[]} items
 * @property {number} subtotal
 * @property {number} shipping
 * @property {number} total
 * @property {string} status
 * @property {string} createdAt
 */

export const CATEGORIES = ['Growth & Performance', 'Recovery & Repair', 'Cognitive Research', 'Wellness Research', 'Bundles'];
