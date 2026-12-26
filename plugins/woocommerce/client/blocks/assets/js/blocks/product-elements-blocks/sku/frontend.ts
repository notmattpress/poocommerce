/**
 * External dependencies
 */
import { getContext, store } from '@wordpress/interactivity';
import '@poocommerce/stores/poocommerce/products';
import type { ProductsStore } from '@poocommerce/stores/poocommerce/products';

const universalLock =
	'I acknowledge that using a private store means my plugin will inevitably break on the next store release.';

const { state: productsState } = store< ProductsStore >(
	'poocommerce/products',
	{},
	{ lock: universalLock }
);

type Context = {
	initialSkuText: string;
	fallbackText: string;
};

store(
	'poocommerce/product-sku',
	{
		state: {
			get skuText(): string {
				const { fallbackText, initialSkuText } =
					getContext< Context >();
				const sku = productsState.productInContext?.sku;
				return ( sku ?? initialSkuText ) || fallbackText;
			},
		},
	},
	{ lock: true }
);
