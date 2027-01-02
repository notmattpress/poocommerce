/**
 * External dependencies
 */
import type { Page } from '@playwright/test';

const toggleVariableProductTour = async ( page: Page, enable: boolean ) => {
	await page.waitForLoadState( 'domcontentloaded' );

	// Get the current user data
	const { id: userId, poocommerce_meta } = await page.evaluate( () => {
		return window.wp.data.select( 'core' ).getCurrentUser();
	} );

	const toggleValue = enable ? 'no' : 'yes';
	const updatedPooCommerceMeta = {
		...poocommerce_meta,
		variable_product_tour_shown: toggleValue,
	};

	// Push the updated user data
	await page.evaluate(
		// eslint-disable-next-line @typescript-eslint/no-shadow
		async ( { userId, updatedPooCommerceMeta } ) => {
			await window.wp.data.dispatch( 'core' ).saveUser( {
				id: userId,
				poocommerce_meta: updatedPooCommerceMeta,
			} );
		},
		{ userId, updatedPooCommerceMeta }
	);

	await page.reload();
};

export { toggleVariableProductTour };
