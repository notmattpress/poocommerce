const path = require( 'path' );

const rootDir = path.resolve( __dirname, '../../' );

/**
 * WordPress packages that must resolve to a single instance across the test
 * environment. pnpm 10 isolates transitive deps more strictly than pnpm 9,
 * creating multiple copies of packages that maintain global singleton state
 * (private-APIs lock/unlock, data registries, blocks registry). Forcing them
 * to the workspace copy via `require.resolve` keeps them in sync.
 *
 * Pattern follows @poocommerce/internal-js-tests' `mapWpModules` approach.
 */
const singletonWpModules = [
	'@wordpress/private-apis',
	'@wordpress/block-editor',
	'@wordpress/blocks',
	'@wordpress/components',
	'@wordpress/core-data',
	'@wordpress/data',
	'@wordpress/editor',
	'@wordpress/hooks',
	'@wordpress/html-entities',
	'@wordpress/keyboard-shortcuts',
	'@wordpress/patterns',
	'@wordpress/rich-text',
	'@wordpress/notices',
	'@wordpress/preferences',
];

const wpSingletonMapper = singletonWpModules.reduce( ( acc, mod ) => {
	try {
		acc[ `^${ mod }$` ] = require.resolve( mod );
	} catch ( e ) {
		// Not a direct dep — skip.
	}
	return acc;
}, {} );

module.exports = {
	rootDir,
	collectCoverageFrom: [
		'assets/js/**/*.js',
		'!**/node_modules/**',
		'!**/vendor/**',
		'!**/test/**',
	],
	moduleDirectories: [ 'node_modules' ],
	moduleNameMapper: {
		'\\.(jpg|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2)$':
			'<rootDir>/tests/js/config/file-mock.js',

		// WordPress singleton modules — bare specifiers only; sub-path
		// imports (e.g. @wordpress/data/build/foo) fall through to normal
		// resolution so they pick up the same physical copy.
		...wpSingletonMapper,
		// core-data sub-path redirects (pre-existing)
		'@wordpress/core-data/build/(.*)$':
			'<rootDir>/node_modules/@wordpress/core-data/build/$1',

		'@poocommerce/product-elements':
			'assets/js/blocks/product-elements-blocks',
		'@poocommerce/icons': 'assets/js/icons',
		'^@poocommerce/settings/(.*)$': 'packages/public-api/settings/$1',
		'^@poocommerce/settings$': 'packages/public-api/settings',
		'@poocommerce/blocks/(.*)$': 'assets/js/blocks/$1',
		'@poocommerce/block-settings': 'assets/js/settings/blocks',
		'@poocommerce/editor-components(.*)$': 'assets/js/editor-components/$1',
		'^@poocommerce/blocks-registry/(.*)$':
			'packages/public-api/blocks-registry/$1',
		'^@poocommerce/blocks-registry$': 'packages/public-api/blocks-registry',
		'^@poocommerce/blocks-checkout/(.*)$':
			'packages/public-api/blocks-checkout/$1',
		'^@poocommerce/blocks-checkout$': 'packages/public-api/blocks-checkout',
		'^@poocommerce/blocks-checkout-events/(.*)$':
			'packages/public-api/blocks-checkout-events/$1',
		'^@poocommerce/blocks-checkout-events$':
			'packages/public-api/blocks-checkout-events',
		'^@poocommerce/blocks-components/(.*)$':
			'packages/public-api/blocks-components/$1',
		'^@poocommerce/blocks-components$':
			'packages/public-api/blocks-components',
		'^@poocommerce/price-format/(.*)$':
			'packages/public-api/price-format/$1',
		'^@poocommerce/price-format$': 'packages/public-api/price-format',
		'@poocommerce/block-hocs(.*)$': 'assets/js/hocs/$1',
		'@poocommerce/base-components(.*)$': 'assets/js/base/components/$1',
		'@poocommerce/base-context(.*)$': 'assets/js/base/context/$1',
		'@poocommerce/base-hocs(.*)$': 'assets/js/base/hocs/$1',
		'@poocommerce/base-hooks(.*)$': 'assets/js/base/hooks/$1',
		'@poocommerce/base-utils(.*)$': 'assets/js/base/utils',
		'^@poocommerce/block-data/(.*)$': 'packages/public-api/block-data/$1',
		'^@poocommerce/block-data$': 'packages/public-api/block-data',
		'@poocommerce/resource-previews': 'assets/js/previews',
		'^@poocommerce/shared-context/(.*)$':
			'packages/public-api/shared-context/$1',
		'^@poocommerce/shared-context$': 'packages/public-api/shared-context',
		'^@poocommerce/shared-hocs/(.*)$': 'packages/public-api/shared-hocs/$1',
		'^@poocommerce/shared-hocs$': 'packages/public-api/shared-hocs',
		'@poocommerce/blocks-test-utils/(.*)$': 'tests/utils/$1',
		'@poocommerce/blocks-test-utils': 'tests/utils',
		'^@poocommerce/types/(.*)$': 'packages/public-api/types/$1',
		'^@poocommerce/types$': 'packages/public-api/types',
		'^@poocommerce/utils/(.*)$': 'assets/js/utils/$1',
		'@poocommerce/utils': 'assets/js/utils',
		'@poocommerce/test-utils/msw': 'tests/js/config/msw-setup.js',
		'^@poocommerce/entities/(.*)$': 'packages/internal/entities/$1',
		'^@poocommerce/entities$': 'packages/internal/entities',
		'^@poocommerce/stores/poocommerce$':
			'assets/js/base/stores/poocommerce/index',
		'^@poocommerce/stores/poocommerce/products$':
			'assets/js/base/stores/products',
		'^@poocommerce/stores/poocommerce/shopper-lists$':
			'assets/js/base/stores/shopper-lists',
		'@poocommerce/stores/(.*)$': 'assets/js/base/stores/$1',
		// Load the ES module build, so that this is a separate copy from the
		// CommonJS build that `@wordpress/components` resolves to. Webpack
		// bundles a separate copy too, and sharing one would let the Cart and
		// Checkout SlotFillProvider capture the block editor's own fills.
		'^wc-bundled-wordpress-components$': path.join(
			path.dirname(
				require.resolve( '@wordpress/components/package.json' )
			),
			'build-module/index.js'
		),
		'^wc-bundled-wordpress-ariakit-portal$': require.resolve(
			'@ariakit/react/portal',
			{
				paths: [
					path.dirname(
						require.resolve( '@wordpress/components/package.json' )
					),
				],
			}
		),
		'^react$': '<rootDir>/node_modules/react',
		'^react-dom$': '<rootDir>/node_modules/react-dom',
		// Catch-all for monorepo @poocommerce/* packages: route bare and
		// subpath imports through source so tests don't depend on built
		// artifacts. Must come after all blocks-internal aliases above and
		// before the generic build-module rewrite so @poocommerce/* subpaths
		// land on src/ instead of build/.
		'^@poocommerce/([^/]+)/(?:src|build|build-module|build-types)/(.+)$':
			'<rootDir>/../../../../packages/js/$1/src/$2',
		'^@poocommerce/([^/]+)/(.+)$':
			'<rootDir>/../../../../packages/js/$1/src/$2',
		'^@poocommerce/([^/]+)$': '<rootDir>/../../../../packages/js/$1/src',
		'^(.+)/build-module/(.*)$': '$1/build/$2',
	},
	preset: '@wordpress/jest-preset-default',
	setupFiles: [ '<rootDir>/tests/js/config/global-mocks.js' ],
	setupFilesAfterEnv: [
		'<rootDir>/tests/js/config/testing-library.js',
		'<rootDir>/tests/js/config/msw-setup.js',
	],
	testPathIgnorePatterns: [
		// The tests of the stylelint plugins run with the others.
		'<rootDir>/bin/(?!stylelint-plugins/test/)',
		'<rootDir>/build/',
		'<rootDir>/docs/',
		'<rootDir>/node_modules/',
		'<rootDir>/vendor/',
		'<rootDir>/tests/',
	],
	resolver: '<rootDir>/tests/js/scripts/resolver.js',
	transform: {
		'^.+\\.(js|ts|tsx)$': '<rootDir>/tests/js/scripts/babel-transformer.js',
	},
	transformIgnorePatterns: [
		// temporal-polyfill and its deps are ESM-only, so they need transforming too.
		// So does the ES module build of `@wordpress/components` mapped above.
		'/node_modules/(?!\\.pnpm/dinero\\.js|dinero\\.js|\\.pnpm/temporal-|temporal-|\\.pnpm/@wordpress\\+components@|@wordpress/components/build-module/)',
	],
	verbose: true,
	cacheDirectory: '<rootDir>/../../node_modules/.cache/jest',
	testEnvironment: 'jest-fixed-jsdom',
};
