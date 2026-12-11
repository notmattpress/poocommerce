/**
 * External dependencies
 */
import { __ } from '@wordpress/i18n';
import {
	// eslint-disable-next-line @typescript-eslint/ban-ts-comment
	// @ts-ignore - Ignoring because `__experimentalToggleGroupControl` is not yet in the type definitions.
	// eslint-disable-next-line @wordpress/no-unsafe-wp-apis
	__experimentalToggleGroupControl as ToggleGroupControl,
	// eslint-disable-next-line @typescript-eslint/ban-ts-comment
	// @ts-ignore - Ignoring because `__experimentalToggleGroupControlOption` is not yet in the type definitions.
	// eslint-disable-next-line @wordpress/no-unsafe-wp-apis
	__experimentalToggleGroupControlOption as ToggleGroupControlOption,
	// eslint-disable-next-line @wordpress/no-unsafe-wp-apis
	__experimentalToolsPanelItem as ToolsPanelItem,
} from '@wordpress/components';

/**
 * Internal dependencies
 */
import { DisplayLayoutControlProps, LayoutOptions } from '../../types';
import { getDefaultDisplayLayout, sanitizeDisplayLayout } from '../../utils';
import { DEFAULT_CAROUSEL_COLUMNS } from '../../constants';

const getHelpText = ( layoutOptions: LayoutOptions ) => {
	switch ( layoutOptions ) {
		case LayoutOptions.GRID:
			return __(
				'Display products using rows and columns.',
				'poocommerce'
			);
		case LayoutOptions.STACK:
			return __( 'Display products in a single column.', 'poocommerce' );
		case LayoutOptions.CAROUSEL:
			return __(
				'Display products in a carousel. It displays a single row of products.',
				'poocommerce'
			);
		default:
			return '';
	}
};

const DEFAULT_VALUE = LayoutOptions.GRID;

const LayoutOptionsControl = ( props: DisplayLayoutControlProps ) => {
	const { type } = props.displayLayout;
	const setDisplayLayout = ( nextType: LayoutOptions ) => {
		props.setAttributes( {
			displayLayout: sanitizeDisplayLayout( {
				...( nextType === LayoutOptions.GRID
					? getDefaultDisplayLayout()
					: {} ),
				...props.displayLayout,
				type: nextType,
				...( nextType === LayoutOptions.CAROUSEL
					? {
							carouselColumns: DEFAULT_CAROUSEL_COLUMNS,
							shrinkColumns: true,
						}
					: {} ),
			} ),
		} );
	};

	return (
		<ToolsPanelItem
			label={ __( 'Layout', 'poocommerce' ) }
			hasValue={ () => type !== DEFAULT_VALUE }
			isShownByDefault
			onDeselect={ () => {
				setDisplayLayout( LayoutOptions.GRID );
			} }
		>
			<ToggleGroupControl
				__next40pxDefaultSize
				__nextHasNoMarginBottom
				label={ __( 'Layout', 'poocommerce' ) }
				isBlock
				onChange={ ( value: LayoutOptions ) => {
					setDisplayLayout( value );
				} }
				help={ getHelpText( type ) }
				value={ type }
			>
				<ToggleGroupControlOption
					value={ LayoutOptions.STACK }
					label={ __( 'Stack', 'poocommerce' ) }
				/>
				<ToggleGroupControlOption
					value={ LayoutOptions.GRID }
					label={ __( 'Grid', 'poocommerce' ) }
				/>
				<ToggleGroupControlOption
					value={ LayoutOptions.CAROUSEL }
					label={ __( 'Carousel', 'poocommerce' ) }
				/>
			</ToggleGroupControl>
		</ToolsPanelItem>
	);
};

export default LayoutOptionsControl;
