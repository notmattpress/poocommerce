<?php
declare( strict_types=1 );

namespace Automattic\PooCommerce\Tests\Internal\StoreApi\Predictability\Harness\Products;

/**
 * An abstract product class, as a base for product types: the product-class check reads it among PooCommerce's
 * classes in its tests.
 */
abstract class BaseProduct extends \WC_Product_Simple {
}
