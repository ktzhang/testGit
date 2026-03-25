/**
 * Created by eduardo on 2/14/15.
 */

require('angular');

angular.module('products', []);

require('./components/products/description/product-description-directive');
require('./components/products/gallery/product-gallery-directive');
require('./components/products/reviews/product-reviews-directive');
require('./components/products/specs/product-specs-directive');
require('./components/products/tabs/product-tabs-directive');

module.exports = angular.module('products');
