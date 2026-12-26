/**
 * External dependencies
 */
import clsx from 'clsx';
import { useProductDataContext } from '@poocommerce/shared-context';
import { __ } from '@wordpress/i18n';
import { withProductDataContext } from '@poocommerce/shared-hocs';

type ProductAverageRatingProps = {
	textAlign?: string;
};

export const Block = ( props: ProductAverageRatingProps ): JSX.Element => {
	const { textAlign } = props;
	const { product } = useProductDataContext();

	const className = clsx( 'wc-block-components-product-average-rating', {
		[ `has-text-align-${ textAlign }` ]: textAlign,
	} );

	return (
		<div className={ className }>
			{ Number( product.average_rating ) > 0
				? product.average_rating
				: __( 'No ratings', 'poocommerce' ) }
		</div>
	);
};

export default withProductDataContext( Block );
