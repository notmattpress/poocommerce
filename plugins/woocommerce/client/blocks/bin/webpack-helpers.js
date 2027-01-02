/* eslint-disable no-console */
/**
 * External dependencies
 */
const path = require( 'path' );
const chalk = require( 'chalk' );
const NODE_ENV = process.env.NODE_ENV || 'development';
const CHECK_CIRCULAR_DEPS = process.env.CHECK_CIRCULAR_DEPS || false;
const ASSET_CHECK = process.env.ASSET_CHECK === 'true';

// See also @poocommerce/dependency-extraction-webpack-plugin/assets/packages and
// docs/internal-developers/enqueueable-packages/README.md. They should stay in sync with this map.
// The dependency extraction plugin will backfill any missing mapping here. Duplicates exist because
// this file has switched between Woo and WordPress versions of the plugin.
// As of 2026, it uses the Woo version to address pnpm peer dependency issues and support
// filesystem cache.
const wcDepMap = {
	'@poocommerce/tracks': false, // Bundle; do not externalize
	'@poocommerce/blocks-registry': [ 'wc', 'wcBlocksRegistry' ],
	'@poocommerce/blocks-checkout-events': [ 'wc', 'blocksCheckoutEvents' ],
	'@poocommerce/settings': [ 'wc', 'wcSettings' ],
	'@poocommerce/block-data': [ 'wc', 'wcBlocksData' ],
	'@poocommerce/data': [ 'wc', 'data' ],
	'@poocommerce/shared-context': [ 'wc', 'wcBlocksSharedContext' ],
	'@poocommerce/shared-hocs': [ 'wc', 'wcBlocksSharedHocs' ],
	'@poocommerce/price-format': [ 'wc', 'priceFormat' ],
	'@poocommerce/blocks-checkout': [ 'wc', 'blocksCheckout' ],
	'@poocommerce/blocks-components': [ 'wc', 'blocksComponents' ],
	'@poocommerce/types': [ 'wc', 'wcTypes' ],
	'@poocommerce/sanitize': [ 'wc', 'sanitize' ],
	'@poocommerce/entities': [ 'wc', 'wcEntities' ],
};
const wcHandleMap = {
	'@poocommerce/tracks': false, // Bundle; no PHP handle needed
	'@poocommerce/blocks-registry': 'wc-blocks-registry',
	'@poocommerce/settings': 'wc-settings',
	'@poocommerce/block-data': 'wc-blocks-data-store',
	'@poocommerce/data': 'wc-store-data',
	'@poocommerce/shared-context': 'wc-blocks-shared-context',
	'@poocommerce/shared-hocs': 'wc-blocks-shared-hocs',
	'@poocommerce/price-format': 'wc-price-format',
	'@poocommerce/blocks-checkout': 'wc-blocks-checkout',
	'@poocommerce/blocks-checkout-events': 'wc-blocks-checkout-events',
	'@poocommerce/blocks-components': 'wc-blocks-components',
	'@poocommerce/types': 'wc-types',
	'@poocommerce/sanitize': 'wc-sanitize',
	'@poocommerce/entities': 'wc-entities',
};

// The bundled token field and its portal provider must share the same Ariakit context.
const bundledWordPressAliases = {
	'wc-bundled-wordpress-components$': '@wordpress/components',
	'wc-bundled-wordpress-ariakit-portal$': path.join(
		path.dirname(
			require.resolve( '@ariakit/react/package.json', {
				paths: [
					path.dirname(
						require.resolve( '@wordpress/components/package.json' )
					),
				],
			} )
		),
		'portal'
	),
};

const getAlias = ( options = {} ) => {
	let { pathPart } = options;
	pathPart = pathPart ? `${ pathPart }/` : '';
	return {
		...bundledWordPressAliases,
		'@poocommerce/product-elements': path.resolve(
			__dirname,
			`../assets/js/${ pathPart }blocks/product-elements-blocks`
		),
		'@poocommerce/base-components': path.resolve(
			__dirname,
			`../assets/js/${ pathPart }base/components/`
		),
		'@poocommerce/base-context': path.resolve(
			__dirname,
			`../assets/js/${ pathPart }base/context/`
		),
		'@poocommerce/base-hocs': path.resolve(
			__dirname,
			`../assets/js/${ pathPart }base/hocs/`
		),
		'@poocommerce/base-hooks': path.resolve(
			__dirname,
			`../assets/js/${ pathPart }base/hooks/`
		),
		'@poocommerce/base-utils': path.resolve(
			__dirname,
			`../assets/js/${ pathPart }base/utils/`
		),
		'@poocommerce/block-data': path.resolve(
			__dirname,
			`../packages/public-api/block-data`
		),
		'@poocommerce/blocks-checkout': path.resolve(
			__dirname,
			`../packages/public-api/blocks-checkout`
		),
		'@poocommerce/blocks-checkout-events': path.resolve(
			__dirname,
			`../packages/public-api/blocks-checkout-events`
		),
		'@poocommerce/blocks-components': path.resolve(
			__dirname,
			`../packages/public-api/blocks-components`
		),
		'@poocommerce/blocks-registry': path.resolve(
			__dirname,
			`../packages/public-api/blocks-registry`
		),
		'@poocommerce/blocks': path.resolve(
			__dirname,
			`../assets/js/${ pathPart }/blocks`
		),
		'@poocommerce/editor-components': path.resolve(
			__dirname,
			`../assets/js/${ pathPart }editor-components/`
		),
		'@poocommerce/block-hocs': path.resolve(
			__dirname,
			`../assets/js/${ pathPart }hocs`
		),
		'@poocommerce/block-settings': path.resolve(
			__dirname,
			'../assets/js/settings/blocks'
		),
		'@poocommerce/icons': path.resolve( __dirname, `../assets/js/icons` ),
		'@poocommerce/resource-previews': path.resolve(
			__dirname,
			`../assets/js/${ pathPart }previews/`
		),
		'@poocommerce/price-format': path.resolve(
			__dirname,
			`../packages/public-api/price-format`
		),
		'@poocommerce/settings': path.resolve(
			__dirname,
			`../packages/public-api/settings`
		),
		'@poocommerce/shared-context': path.resolve(
			__dirname,
			`../packages/public-api/shared-context`
		),
		'@poocommerce/shared-hocs': path.resolve(
			__dirname,
			`../packages/public-api/shared-hocs`
		),
		'@poocommerce/types': path.resolve(
			__dirname,
			`../packages/public-api/types/`
		),
		'@poocommerce/utils': path.resolve( __dirname, `../assets/js/utils/` ),
		'@poocommerce/entities': path.resolve(
			__dirname,
			`../packages/internal/entities/`
		),
		'react/jsx-dev-runtime': require.resolve( 'react/jsx-dev-runtime' ),
		'react/jsx-runtime': require.resolve( 'react/jsx-runtime' ),
	};
};

// Activates the `"wc-source"` conditional export declared in each
// `packages/js/*` package.json. Webpack walks the package's exports map and
// picks `./src/index.ts` directly — eliminating the need to pre-build the few
// `@poocommerce/*` packages that blocks bundles (i.e. not externalized via
// `wcDepMap`). The condition is namespaced (`wc-` prefix) so it never collides
// with third-party packages that publish their own `"source"` conditional
// export. `'...'` extends the default webpack condition list.
const getResolve = ( { alias, resolvePlugins = [] } = {} ) => ( {
	conditionNames: [ 'wc-source', '...' ],
	plugins: resolvePlugins,
	...( alias ? { alias } : {} ),
} );

const requestToExternal = ( request ) => {
	if ( request in wcDepMap ) {
		return wcDepMap[ request ];
	}
	if ( request === 'react-dom/client' ) {
		// React 18 split createRoot/hydrateRoot into react-dom/client.
		// WordPress's wp-react-dom UMD aggregates both entrypoints onto the
		// same window.ReactDOM global. DEWP's default mapper doesn't know
		// about the subpath yet
		// (https://github.com/WordPress/gutenberg/pull/77326),
		// so map it here.
		return 'ReactDOM';
	}
};

const requestToHandle = ( request ) => {
	if ( request in wcHandleMap ) {
		return wcHandleMap[ request ];
	}
	if ( request === 'react-dom/client' ) {
		return 'react-dom';
	}
};

const getProgressBarPluginConfig = ( name ) => {
	return {
		format:
			chalk.blue( `Building ${ name }` ) +
			' [:bar] ' +
			chalk.green( ':percent' ) +
			' :msg (:elapsed seconds)',
		summary: false,
		customSummary: ( time ) => {
			console.log(
				chalk.green.bold(
					`${ name } assets build completed (${ time })`
				)
			);
		},
	};
};

const omit = ( object, keys ) =>
	Object.fromEntries(
		Object.entries( object ?? {} ).filter(
			( [ key ] ) => ! keys.includes( key )
		)
	);

const getCacheGroups = () => ( {
	'base-components': {
		test: /\/assets\/js\/base\/components\//,
		name( module, chunks, cacheGroupKey ) {
			const moduleFileName = module
				.identifier()
				.split( '/' )
				.reduceRight( ( item ) => item );
			const allChunksNames = chunks
				.map( ( item ) => item.name )
				.join( '~' );
			return `${ cacheGroupKey }-${ allChunksNames }-${ moduleFileName }`;
		},
	},
	'base-context': {
		test: /\/assets\/js\/base\/context\//,
		name( module, chunks, cacheGroupKey ) {
			const moduleFileName = module
				.identifier()
				.split( '/' )
				.reduceRight( ( item ) => item );
			const allChunksNames = chunks
				.map( ( item ) => item.name )
				.join( '~' );
			return `${ cacheGroupKey }-${ allChunksNames }-${ moduleFileName }`;
		},
	},
	'base-hooks': {
		test: /\/assets\/js\/base\/hooks\//,
		name( module, chunks, cacheGroupKey ) {
			const moduleFileName = module
				.identifier()
				.split( '/' )
				.reduceRight( ( item ) => item );
			const allChunksNames = chunks
				.map( ( item ) => item.name )
				.join( '~' );
			return `${ cacheGroupKey }-${ allChunksNames }-${ moduleFileName }`;
		},
	},
	'base-utils': {
		test: /\/assets\/js\/base\/utils\//,
		name( module, chunks, cacheGroupKey ) {
			const moduleFileName = module
				.identifier()
				.split( '/' )
				.reduceRight( ( item ) => item );
			const allChunksNames = chunks
				.map( ( item ) => item.name )
				.join( '~' );
			return `${ cacheGroupKey }-${ allChunksNames }-${ moduleFileName }`;
		},
	},
} );

module.exports = {
	NODE_ENV,
	CHECK_CIRCULAR_DEPS,
	ASSET_CHECK,
	bundledWordPressAliases,
	getAlias,
	getResolve,
	requestToHandle,
	requestToExternal,
	getProgressBarPluginConfig,
	getCacheGroups,
	omit,
};
