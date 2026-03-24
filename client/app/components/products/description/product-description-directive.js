/**
 * Created by eduardo on 2/14/15.
 */
angular.module('products').directive('productDescription', function() {
  return {
    restrict: 'E',
    templateUrl: 'components/products/description/product-description.html'
  };
});
