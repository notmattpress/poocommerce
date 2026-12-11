<?php
/**
 * PooCommerce advanced settings
 *
 * @package  PooCommerce\Admin
 */

use Automattic\PooCommerce\Internal\Features\FeaturesController;
use Automattic\PooCommerce\Utilities\FeaturesUtil;

defined( 'ABSPATH' ) || exit;

/**
 * Settings for API.
 */
if ( class_exists( 'WC_Settings_Advanced', false ) ) {
	return new WC_Settings_Advanced();
}

/**
 * WC_Settings_Advanced.
 */
class WC_Settings_Advanced extends WC_Settings_Page {

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->id    = 'advanced';
		$this->label = __( 'Advanced', 'poocommerce' );

		parent::__construct();
		$this->notices();
	}

	/**
	 * Setting page icon.
	 *
	 * @var string
	 */
	public $icon = 'more';

	/**
	 * Get own sections.
	 *
	 * @return array
	 */
	protected function get_own_sections() {
		$sections = array(
			''     => __( 'Page setup', 'poocommerce' ),
			'keys' => __( 'REST API keys', 'poocommerce' ),
		);

		$features_controller = wc_get_container()->get( FeaturesController::class );
		if ( $features_controller->feature_is_enabled( 'rest_api_caching' ) ) {
			$sections['rest_api_caching'] = __( 'REST API caching', 'poocommerce' );
		}

		$sections['webhooks'] = __( 'Webhooks', 'poocommerce' );

		if ( has_filter( 'poocommerce_settings_rest_api' ) ) {
			$sections['legacy_api'] = __( 'Legacy API', 'poocommerce' );
		}

		$sections['poocommerce_com'] = __( 'PooCommerce.com', 'poocommerce' );

		if ( FeaturesUtil::feature_is_enabled( 'blueprint' ) ) {
			$sections['blueprint'] = __( 'Blueprint (beta)', 'poocommerce' );
		}

		return $sections;
	}

	/**
	 * Get settings for the default section.
	 *
	 * @return array
	 */
	protected function get_settings_for_default_section() {
		$settings =
			array(
				array(
					'title' => __( 'Page setup', 'poocommerce' ),
					'desc'  => __( 'Select the pages PooCommerce uses for the cart, checkout, accounts, and store policies.', 'poocommerce' ),
					'type'  => 'title',
					'id'    => 'advanced_page_options',
				),

				array(
					'title'     => __( 'Cart page', 'poocommerce' ),
					/* Translators: %s Page contents. */
					'desc'      => __( 'Page where shoppers review their shopping cart', 'poocommerce' ),
					'id'        => 'poocommerce_cart_page_id',
					'abilities' => array(
						'read'  => true,
						'write' => true,
					),
					'type'      => 'single_select_page_with_search',
					'default'   => '',
					'class'     => 'wc-page-search',
					'css'       => 'min-width:300px;',
					'args'      => array(
						'exclude' =>
							array(
								wc_get_page_id( 'checkout' ),
								wc_get_page_id( 'myaccount' ),
							),
					),
					'desc_tip'  => true,
					'autoload'  => true,
				),

				array(
					'title'     => __( 'Checkout page', 'poocommerce' ),
					/* Translators: %s Page contents. */
					'desc'      => __( 'Page where shoppers go to finalize their purchase', 'poocommerce' ),
					'id'        => 'poocommerce_checkout_page_id',
					'abilities' => array(
						'read'  => true,
						'write' => true,
					),
					'type'      => 'single_select_page_with_search',
					'default'   => wc_get_page_id( 'checkout' ),
					'class'     => 'wc-page-search',
					'css'       => 'min-width:300px;',
					'args'      => array(
						'exclude' =>
							array(
								wc_get_page_id( 'cart' ),
								wc_get_page_id( 'myaccount' ),
							),
					),
					'desc_tip'  => true,
					'autoload'  => true,
				),

				array(
					'title'     => __( 'My account page', 'poocommerce' ),
					/* Translators: %s Page contents. */
					'desc'      => sprintf( __( 'Page contents: [%s]', 'poocommerce' ), apply_filters( 'poocommerce_my_account_shortcode_tag', 'poocommerce_my_account' ) ), // phpcs:ignore PooCommerce.Commenting.CommentHooks.HookCommentWrongStyle -- The preceding comment describes the translated string.
					'id'        => 'poocommerce_myaccount_page_id',
					'abilities' => array(
						'read'  => true,
						'write' => true,
					),
					'type'      => 'single_select_page_with_search',
					'default'   => '',
					'class'     => 'wc-page-search',
					'css'       => 'min-width:300px;',
					'args'      => array(
						'exclude' =>
							array(
								wc_get_page_id( 'cart' ),
								wc_get_page_id( 'checkout' ),
							),
					),
					'desc_tip'  => true,
					'autoload'  => true,
				),

				array(
					'title'     => __( 'Terms and conditions', 'poocommerce' ),
					'desc'      => __( 'If you define a "Terms" page the customer will be asked if they accept them when checking out.', 'poocommerce' ),
					'id'        => 'poocommerce_terms_page_id',
					'abilities' => array(
						'read'  => true,
						'write' => true,
					),
					'default'   => '',
					'class'     => 'wc-page-search',
					'css'       => 'min-width:300px;',
					'type'      => 'single_select_page_with_search',
					'args'      => array( 'exclude' => wc_get_page_id( 'checkout' ) ),
					'desc_tip'  => true,
					'autoload'  => true,
				),

				array(
					'title'     => __( 'Refund and returns policy', 'poocommerce' ),
					'desc'      => __( 'Select the page describing your store\'s refund and returns policy. PooCommerce shares it with search engines once it is publicly available.', 'poocommerce' ),
					'id'        => 'poocommerce_refund_returns_page_id',
					'abilities' => array(
						'read'  => true,
						'write' => true,
					),
					'default'   => '',
					'class'     => 'wc-page-search',
					'css'       => 'min-width:300px;',
					'type'      => 'single_select_page_with_search',
					'args'      => array(
						'exclude' => array_values(
							array_filter(
								array(
									wc_get_page_id( 'cart' ),
									wc_get_page_id( 'checkout' ),
									wc_get_page_id( 'shop' ),
									wc_get_page_id( 'myaccount' ),
								),
								static fn ( $page_id ) => $page_id > 0
							)
						),
					),
					'desc_tip'  => true,
					'autoload'  => false,
				),

				array(
					'type' => 'sectionend',
					'id'   => 'advanced_page_options',
				),

				array(
					'title' => '',
					'type'  => 'title',
					'id'    => 'checkout_process_options',
				),

				'force_ssl_checkout'   => array(
					'title'           => __( 'Secure checkout', 'poocommerce' ),
					'desc'            => __( 'Force secure checkout', 'poocommerce' ),
					'id'              => 'poocommerce_force_ssl_checkout',
					'abilities'       => array(
						'read'  => true,
						'write' => true,
					),
					'default'         => 'no',
					'type'            => 'checkbox',
					'checkboxgroup'   => 'start',
					'show_if_checked' => 'option',
					/* Translators: %s Docs URL. */
					'desc_tip'        => sprintf( __( 'Force SSL (HTTPS) on the checkout pages (<a href="%s" target="_blank">an SSL Certificate is required</a>).', 'poocommerce' ), 'https://poocommerce.com/document/ssl-and-https/#section-3' ),
				),

				'unforce_ssl_checkout' => array(
					'desc'            => __( 'Force HTTP when leaving the checkout', 'poocommerce' ),
					'id'              => 'poocommerce_unforce_ssl_checkout',
					'abilities'       => array(
						'read'  => true,
						'write' => true,
					),
					'default'         => 'no',
					'type'            => 'checkbox',
					'checkboxgroup'   => 'end',
					'show_if_checked' => 'yes',
				),

				array(
					'type' => 'sectionend',
					'id'   => 'checkout_process_options',
				),

				array(
					'title' => __( 'Checkout endpoints', 'poocommerce' ),
					'type'  => 'title',
					'desc'  => __( 'Endpoints are appended to your page URLs to handle specific actions during the checkout process. They should be unique.', 'poocommerce' ),
					'id'    => 'checkout_endpoint_options',
				),

				array(
					'title'     => __( 'Pay', 'poocommerce' ),
					'desc'      => __( 'Endpoint for the "Checkout &rarr; Pay" page.', 'poocommerce' ),
					'id'        => 'poocommerce_checkout_pay_endpoint',
					'abilities' => array(
						'read'  => true,
						'write' => true,
					),
					'type'      => 'text',
					'default'   => 'order-pay',
					'desc_tip'  => true,
				),

				array(
					'title'     => __( 'Order received', 'poocommerce' ),
					'desc'      => __( 'Endpoint for the "Checkout &rarr; Order received" page.', 'poocommerce' ),
					'id'        => 'poocommerce_checkout_order_received_endpoint',
					'abilities' => array(
						'read'  => true,
						'write' => true,
					),
					'type'      => 'text',
					'default'   => 'order-received',
					'desc_tip'  => true,
				),

				array(
					'title'     => __( 'Add payment method', 'poocommerce' ),
					'desc'      => __( 'Endpoint for the "Checkout &rarr; Add payment method" page.', 'poocommerce' ),
					'id'        => 'poocommerce_myaccount_add_payment_method_endpoint',
					'abilities' => array(
						'read'  => true,
						'write' => true,
					),
					'type'      => 'text',
					'default'   => 'add-payment-method',
					'desc_tip'  => true,
				),

				array(
					'title'     => __( 'Delete payment method', 'poocommerce' ),
					'desc'      => __( 'Endpoint for the delete payment method page.', 'poocommerce' ),
					'id'        => 'poocommerce_myaccount_delete_payment_method_endpoint',
					'abilities' => array(
						'read'  => true,
						'write' => true,
					),
					'type'      => 'text',
					'default'   => 'delete-payment-method',
					'desc_tip'  => true,
				),

				array(
					'title'     => __( 'Set default payment method', 'poocommerce' ),
					'desc'      => __( 'Endpoint for the setting a default payment method page.', 'poocommerce' ),
					'id'        => 'poocommerce_myaccount_set_default_payment_method_endpoint',
					'abilities' => array(
						'read'  => true,
						'write' => true,
					),
					'type'      => 'text',
					'default'   => 'set-default-payment-method',
					'desc_tip'  => true,
				),

				array(
					'type' => 'sectionend',
					'id'   => 'checkout_endpoint_options',
				),

				array(
					'title' => __( 'Account endpoints', 'poocommerce' ),
					'type'  => 'title',
					'desc'  => __( 'Endpoints are appended to your page URLs to handle specific actions on the accounts pages. They should be unique and can be left blank to disable the endpoint.', 'poocommerce' ),
					'id'    => 'account_endpoint_options',
				),

				array(
					'title'     => __( 'Orders', 'poocommerce' ),
					'desc'      => __( 'Endpoint for the "My account &rarr; Orders" page.', 'poocommerce' ),
					'id'        => 'poocommerce_myaccount_orders_endpoint',
					'abilities' => array(
						'read'  => true,
						'write' => true,
					),
					'type'      => 'text',
					'default'   => 'orders',
					'desc_tip'  => true,
				),

				array(
					'title'     => __( 'View order', 'poocommerce' ),
					'desc'      => __( 'Endpoint for the "My account &rarr; View order" page.', 'poocommerce' ),
					'id'        => 'poocommerce_myaccount_view_order_endpoint',
					'abilities' => array(
						'read'  => true,
						'write' => true,
					),
					'type'      => 'text',
					'default'   => 'view-order',
					'desc_tip'  => true,
				),

				array(
					'title'     => __( 'Downloads', 'poocommerce' ),
					'desc'      => __( 'Endpoint for the "My account &rarr; Downloads" page.', 'poocommerce' ),
					'id'        => 'poocommerce_myaccount_downloads_endpoint',
					'abilities' => array(
						'read'  => true,
						'write' => true,
					),
					'type'      => 'text',
					'default'   => 'downloads',
					'desc_tip'  => true,
				),

				array(
					'title'     => __( 'Edit account', 'poocommerce' ),
					'desc'      => __( 'Endpoint for the "My account &rarr; Edit account" page.', 'poocommerce' ),
					'id'        => 'poocommerce_myaccount_edit_account_endpoint',
					'abilities' => array(
						'read'  => true,
						'write' => true,
					),
					'type'      => 'text',
					'default'   => 'edit-account',
					'desc_tip'  => true,
				),

				array(
					'title'     => __( 'Addresses', 'poocommerce' ),
					'desc'      => __( 'Endpoint for the "My account &rarr; Addresses" page.', 'poocommerce' ),
					'id'        => 'poocommerce_myaccount_edit_address_endpoint',
					'abilities' => array(
						'read'  => true,
						'write' => true,
					),
					'type'      => 'text',
					'default'   => 'edit-address',
					'desc_tip'  => true,
				),

				array(
					'title'     => __( 'Payment methods', 'poocommerce' ),
					'desc'      => __( 'Endpoint for the "My account &rarr; Payment methods" page.', 'poocommerce' ),
					'id'        => 'poocommerce_myaccount_payment_methods_endpoint',
					'abilities' => array(
						'read'  => true,
						'write' => true,
					),
					'type'      => 'text',
					'default'   => 'payment-methods',
					'desc_tip'  => true,
				),

				array(
					'title'     => __( 'Lost password', 'poocommerce' ),
					'desc'      => __( 'Endpoint for the "My account &rarr; Lost password" page.', 'poocommerce' ),
					'id'        => 'poocommerce_myaccount_lost_password_endpoint',
					'abilities' => array(
						'read'  => true,
						'write' => true,
					),
					'type'      => 'text',
					'default'   => 'lost-password',
					'desc_tip'  => true,
				),

				array(
					'title'     => __( 'Logout', 'poocommerce' ),
					'desc'      => __( 'Endpoint for the triggering logout. You can add this to your menus via a custom link: yoursite.com/?customer-logout=true', 'poocommerce' ),
					'id'        => 'poocommerce_logout_endpoint',
					'abilities' => array(
						'read'  => true,
						'write' => true,
					),
					'type'      => 'text',
					'default'   => 'customer-logout',
					'desc_tip'  => true,
				),

				array(
					'type' => 'sectionend',
					'id'   => 'account_endpoint_options',
				),
			);

		$settings = apply_filters( 'poocommerce_settings_pages', $settings );

		if ( wc_site_is_https() ) {
			unset( $settings['unforce_ssl_checkout'], $settings['force_ssl_checkout'] );
		}

		return $settings;
	}

	/**
	 * Get settings for the PooCommerce.com section.
	 *
	 * @return array
	 */
	protected function get_settings_for_poocommerce_com_section() {
		$tracking_info_text = sprintf( '<a href="%s" target="_blank">%s</a>', 'https://poocommerce.com/usage-tracking', esc_html__( 'PooCommerce.com Usage Tracking Documentation', 'poocommerce' ) );

		$settings =
			array(
				array(
					'title' => esc_html__( 'Usage Tracking', 'poocommerce' ),
					'type'  => 'title',
					'id'    => 'tracking_options',
					'desc'  => __( 'Gathering usage data allows us to tailor your store setup experience, offer more relevant content, and help make PooCommerce better for everyone.', 'poocommerce' ),
				),
				array(
					'title'         => __( 'Enable tracking', 'poocommerce' ),
					'desc'          => __( 'Allow usage of PooCommerce to be tracked', 'poocommerce' ),
					/* Translators: %s URL to tracking info screen. */
					'desc_tip'      => sprintf( esc_html__( 'To opt out, leave this box unticked. Your store remains untracked, and no data will be collected. Read about what usage data is tracked at: %s.', 'poocommerce' ), $tracking_info_text ),
					'id'            => 'poocommerce_allow_tracking',
					'abilities'     => array( 'read' => true ),
					'type'          => 'checkbox',
					'checkboxgroup' => 'start',
					'default'       => 'no',
					'autoload'      => true,
				),
				array(
					'type' => 'sectionend',
					'id'   => 'tracking_options',
				),
				array(
					'title' => esc_html__( 'Marketplace suggestions', 'poocommerce' ),
					'type'  => 'title',
					'id'    => 'marketplace_suggestions',
					'desc'  => __( 'We show contextual suggestions for official extensions that may be helpful to your store.', 'poocommerce' ),
				),
				array(
					'title'         => __( 'Show Suggestions', 'poocommerce' ),
					'desc'          => __( 'Display suggestions within PooCommerce', 'poocommerce' ),
					'desc_tip'      => esc_html__( 'Leave this box unchecked if you do not want to pull suggested extensions from PooCommerce.com. Payment provider offers on the Payments settings page are not affected by this setting.', 'poocommerce' ),
					'id'            => 'poocommerce_show_marketplace_suggestions',
					'abilities'     => array(
						'read'  => true,
						'write' => true,
					),
					'type'          => 'checkbox',
					'checkboxgroup' => 'start',
					'default'       => 'yes',
					'autoload'      => true,
				),
				array(
					'type' => 'sectionend',
					'id'   => 'marketplace_suggestions',
				),
			);

		return apply_filters( 'poocommerce_com_integration_settings', $settings );
	}

	/**
	 * Get settings for the legacy API section.
	 *
	 * The section is only registered when an extension has hooked into the
	 * `poocommerce_settings_rest_api` filter, so this acts purely as an
	 * extension point — core no longer ships any settings of its own here.
	 *
	 * @return array
	 */
	protected function get_settings_for_legacy_api_section() {
		/**
		 * Filter the settings rendered in the Legacy API section of the Advanced settings tab.
		 *
		 * Core no longer ships any settings in this section; the section itself is only
		 * registered when at least one callback is hooked into this filter.
		 *
		 * @since 3.4.0
		 * @param array $settings Settings array. Empty by default.
		 */
		return apply_filters( 'poocommerce_settings_rest_api', array() );
	}

	/**
	 * Get settings for the REST API caching section.
	 *
	 * @return array
	 */
	protected function get_settings_for_rest_api_caching_section() {
		$has_object_cache = wp_using_ext_object_cache();

		$settings = array(
			array(
				'title' => __( 'REST API response cache', 'poocommerce' ),
				'type'  => 'title',
				'desc'  => __( 'These settings control backend caching and cache control headers for REST API responses.', 'poocommerce' ),
				'id'    => 'rest_api_cache_options',
			),
		);

		if ( ! $has_object_cache ) {
			$settings[] = array(
				'type'        => 'notice',
				'id'          => 'rest_api_cache_warning',
				'notice_type' => 'warning',
				'text'        => sprintf(
					/* translators: %1$s and %2$s are opening and closing <a> tags */
					__( 'Backend caching requires a WordPress object cache plugin (Redis, Memcached, etc.) to be installed and active. %1$sLearn more about object caching%2$s.', 'poocommerce' ),
					'<a href="https://developer.wordpress.org/reference/classes/wp_object_cache/" target="_blank">',
					'</a>'
				),
			);
		}

		$backend_caching_setting = array(
			'title'       => __( 'Enable backend caching', 'poocommerce' ),
			'desc'        => __( 'Cache REST API responses on the server', 'poocommerce' ),
			'id'          => 'poocommerce_rest_api_enable_backend_caching',
			'abilities'   => array(
				'read'  => true,
				'write' => true,
			),
			'type'        => 'checkbox',
			'default'     => 'no',
			'disabled'    => ! $has_object_cache,
			'fixed_value' => $has_object_cache ? null : 'no',
			'desc_tip'    => __( 'Enables responses for REST API endpoints configured as cacheable. Requires an external object cache.<br/>This setting should be enabled only if no other plugins that handle caching are active.', 'poocommerce' ),
		);

		$settings[] = $backend_caching_setting;

		$settings[] = array(
			'title'     => __( 'Enable cache control headers', 'poocommerce' ),
			'desc'      => __( 'Send cache control headers and support 304 Not Modified responses', 'poocommerce' ),
			'id'        => 'poocommerce_rest_api_enable_cache_headers',
			'abilities' => array(
				'read'  => true,
				'write' => true,
			),
			'type'      => 'checkbox',
			'default'   => 'yes',
			'desc_tip'  => __( 'Enables including ETag and Cache-Control headers, and returning 304 Not Modified responses, for REST API endpoints configured as cacheable.', 'poocommerce' ),
		);

		$settings[] = array(
			'type' => 'sectionend',
			'id'   => 'rest_api_cache_options',
		);

		/**
		 * Filter REST API cache settings.
		 *
		 * @since 10.5.0
		 * @param array $settings REST API cache settings.
		 */
		return apply_filters( 'poocommerce_rest_api_cache_settings', $settings );
	}

	/**
	 * Get settings for the Blueprint section.
	 *
	 * @return array
	 */
	protected function get_settings_for_blueprint_section() {
		$settings =
			array(
				array(
					'id'   => 'wc_settings_blueprint_slotfill',
					'type' => 'slotfill_placeholder',
				),
			);

		return $settings;
	}

	/**
	 * Form method.
	 *
	 * @deprecated 3.4.4
	 *
	 * @param  string $method Method name.
	 *
	 * @return string
	 */
	public function form_method( $method ) {
		return 'post';
	}

	/**
	 * Notices.
	 */
	private function notices() {
		// phpcs:disable WordPress.Security.NonceVerification.Recommended
		if ( isset( $_GET['section'] ) && 'webhooks' === $_GET['section'] ) {
			WC_Admin_Webhooks::notices();
		}
		if ( isset( $_GET['section'] ) && 'keys' === $_GET['section'] ) {
			WC_Admin_API_Keys::notices();
		}
		// phpcs:enable
	}

	/**
	 * Output the settings.
	 */
	public function output() {
		global $current_section, $hide_save_button;

		if ( 'blueprint' === $current_section ) {
			$hide_save_button = true;
		}

		if ( 'webhooks' === $current_section ) {
			WC_Admin_Webhooks::page_output();
		} elseif ( 'keys' === $current_section ) {
			WC_Admin_API_Keys::page_output();
		} else {
			parent::output();
		}
	}

	/**
	 * Save settings.
	 */
	public function save() {
		// phpcs:disable WordPress.Security.NonceVerification.Missing
		global $current_section;

		$prev_value = 'yes' === get_option( 'poocommerce_allow_tracking', 'no' ) ? 'yes' : 'no';
		$new_value  = isset( $_POST['poocommerce_allow_tracking'] ) && ( 'yes' === $_POST['poocommerce_allow_tracking'] || '1' === $_POST['poocommerce_allow_tracking'] ) ? 'yes' : 'no';

		if ( apply_filters( 'poocommerce_rest_api_valid_to_save', ! in_array( $current_section, array( 'keys', 'webhooks' ), true ) ) ) {
			// Prevent the T&Cs and checkout page from being set to the same page.
			if ( isset( $_POST['poocommerce_terms_page_id'], $_POST['poocommerce_checkout_page_id'] ) && $_POST['poocommerce_terms_page_id'] === $_POST['poocommerce_checkout_page_id'] ) {
				$_POST['poocommerce_terms_page_id'] = '';
			}

			// Prevent the Cart, checkout and my account page from being set to the same page.
			if ( isset( $_POST['poocommerce_cart_page_id'], $_POST['poocommerce_checkout_page_id'], $_POST['poocommerce_myaccount_page_id'] ) ) {
				if ( $_POST['poocommerce_cart_page_id'] === $_POST['poocommerce_checkout_page_id'] ) {
					$_POST['poocommerce_checkout_page_id'] = '';
				}
				if ( $_POST['poocommerce_cart_page_id'] === $_POST['poocommerce_myaccount_page_id'] ) {
					$_POST['poocommerce_myaccount_page_id'] = '';
				}
				if ( $_POST['poocommerce_checkout_page_id'] === $_POST['poocommerce_myaccount_page_id'] ) {
					$_POST['poocommerce_myaccount_page_id'] = '';
				}
			}

			if ( class_exists( 'WC_Tracks' ) && 'no' === $new_value && 'yes' === $prev_value ) {
				WC_Tracks::track_poocommerce_allow_tracking_toggled( $prev_value, $new_value, 'settings' );
			}

			$this->save_settings_for_current_section();
			$this->do_update_options_action();

			if ( class_exists( 'WC_Tracks' ) && 'yes' === $new_value && 'no' === $prev_value ) {
				WC_Tracks::track_poocommerce_allow_tracking_toggled( $prev_value, $new_value, 'settings' );
			}
		}
		// phpcs:enable
	}
}

// phpcs:disable Generic.Files.OneObjectStructurePerFile.MultipleFound, Generic.Commenting.Todo.CommentFound
/**
 * WC_Settings_Rest_API class.
 *
 * @deprecated 3.4 in favour of WC_Settings_Advanced.
 */
class WC_Settings_Rest_API extends WC_Settings_Advanced {
}

return new WC_Settings_Advanced();
// phpcs:enable
