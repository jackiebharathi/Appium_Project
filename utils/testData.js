module.exports = {
  search: {
    validQuery: 'chip',
    expectedResultCount: '2 items',
    noResultQuery: 'xyz123',
  },

  home: {
    deliveryAddress: 'Delivery to 1600 Amphitheater Way',
    filterTabs: ['Organic', 'Gluten-free', 'Dairy-free', 'Sweet'],
    sections: [
      "Android's picks",
      'Popular on Jetsnack',
      'Newly Added',
      'WFH favourites',
      'Only on Jetsnack',
    ],
    placeholderTagline: 'A tag line',
  },

  cart: {
    emptyOrderHeader: 'Order (0 items)', // kept for reference; app default state has items
    shippingCost: '₹3.69',
    totalWhenEmpty: '₹3.69',
    subtotalWhenEmpty: '₹0.00',
    inspiredItems: ['KitKat'], // visible in Inspired section; others may need scroll
  },

  profile: {
    wipMessage: 'This is currently work in progress',
    wipSubtitle: 'Grab a beverage and check back later!',
  },

  itemDetail: {
    defaultQuantity: '1',
    seeMoreLabel: 'SEE MORE',
    addToCartLabel: 'ADD TO CART',
  },

  nav: {
    home: 'Home',
    search: 'Search',
    cart: 'Cart',
    profile: 'Profile',
  },
}
