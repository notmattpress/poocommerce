<?php
/**
 * Mock ComingSoonRequestHandler from PooCommerce before 11.4, which has no is_showing_coming_soon().
 *
 * @package automattic/poocommerce-analytics
 */

namespace Automattic\PooCommerce\Internal\ComingSoon;

if ( ! class_exists( ComingSoonRequestHandler::class, false ) ) {
	/**
	 * Mock ComingSoonRequestHandler class from PooCommerce before 11.4.
	 */
	class ComingSoonRequestHandler {}
}
