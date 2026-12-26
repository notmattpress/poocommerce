<?php
/**
 * Customer back-in-stock notification email.
 *
 * This template can be overridden by copying it to yourtheme/poocommerce/emails/customer-stock-notification.php.
 *
 * HOWEVER, on occasion PooCommerce will need to update template files and you
 * (the theme developer) will need to copy the new files to your theme to
 * maintain compatibility. We try to do this as little as possible, but it does
 * happen. When this occurs the version of the template file will be bumped and
 * the readme will list any important changes.
 *
 * @see https://poocommerce.com/document/template-structure/
 * @package PooCommerce\Templates\Emails
 * @version 11.4.0
 */

// Exit if accessed directly.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Hook: poocommerce_email_header.
 *
 * @since 10.2.0
 *
 * @hooked WC_Emails::email_header() Output the email header
 */
do_action( 'poocommerce_email_header', $email_heading, $email );

?>

<table border="0" cellpadding="0" cellspacing="0" id="notification__container"><tr><td>

	<div id="notification__into_content">
		<?php echo wp_kses_post( wpautop( wptexturize( $intro_content ) ) ); ?>
	</div>

	<div id="notification__product">
		<?php
		/**
		 * Hook: poocommerce_email_stock_notification_product.
		 *
		 * @since 10.2.0
		 *
		 * @hooked \Automattic\PooCommerce\Internal\StockNotifications\Templates::email_product_image - 10
		 * @hooked \Automattic\PooCommerce\Internal\StockNotifications\Templates::email_product_title - 20
		 * @hooked \Automattic\PooCommerce\Internal\StockNotifications\Templates::email_product_attributes - 30
		 * @hooked \Automattic\PooCommerce\Internal\StockNotifications\Templates::email_product_price - 40
		 */
		do_action( 'poocommerce_email_stock_notification_product', $product, $notification, $plain_text, $email );
		?>

		<a href="<?php echo esc_url( $button_link ); ?>" id="notification__action_button">
			<?php echo esc_html( $button_text ); ?>
		</a>
	</div>

	<table id="notification__footer"><tr><td>

		<?php
		echo esc_html( __( 'You have received this message because your e-mail address was used to sign up for stock notifications on our store.', 'poocommerce' ) );
		echo ' ';

		if ( $account_link ) {
			if ( $is_guest ) {
				esc_html_e( 'Create an account or log in with this email address to manage your notifications.', 'poocommerce' );
				echo ' ';
			}
			printf( '<a href="%1$s" id="notification__manage_link">%2$s</a>', esc_url( $account_link ), esc_html__( 'Manage notifications', 'poocommerce' ) );
		}
		?>
		<br><br>
		<?php

		/**
		 * Show user-defined additional content - this is set in each email's settings.
		 */
		if ( $additional_content ) {
			echo wp_kses_post( wpautop( wptexturize( $additional_content ) ) );
		}
		?>
	</td></tr></table>

</td></tr></table>

<?php

/**
 * Hook: poocommerce_email_footer.
 *
 * @since 10.2.0
 *
 * @hooked WC_Emails::email_footer() Output the email footer
 */
do_action( 'poocommerce_email_footer', $email );
