<?php
/**
 * Bootstrap.
 *
 * @package automattic/poocommerce-analytics
 */

/**
 * Include the composer autoloader.
 */
require_once __DIR__ . '/../../vendor/autoload.php';

// Include PooCommerce mocks before initializing test environment.
require_once __DIR__ . '/mocks/poocommerce-functions.php';
require_once __DIR__ . '/mocks/class-wc-order.php';
require_once __DIR__ . '/mocks/class-wc-product.php';
require_once __DIR__ . '/mocks/class-wc-tracks.php';
require_once __DIR__ . '/mocks/class-order-util.php';

// Loaded on first use, so an isolated test can define an older PooCommerce's handler first.
spl_autoload_register(
	function ( $class_name ) {
		if ( 'Automattic\\PooCommerce\\Internal\\ComingSoon\\ComingSoonRequestHandler' === $class_name ) {
			require_once __DIR__ . '/mocks/class-coming-soon-request-handler.php';
		}
	}
);

// A @runInSeparateProcess test runs from stdin with an empty SCRIPT_FILENAME, so wp_guess_url() warns on PHP 7.4.
if ( empty( $_SERVER['SCRIPT_FILENAME'] ) ) {
	$_SERVER['SCRIPT_FILENAME'] = __FILE__;
}

// Initialize WordPress test environment using WorDBless (database-less).
\WorDBless\Load::load();

// Depends on WP_REST_Controller, so it must come after WorDBless has loaded core.
require_once __DIR__ . '/mocks/class-wc-rest-controller.php';
