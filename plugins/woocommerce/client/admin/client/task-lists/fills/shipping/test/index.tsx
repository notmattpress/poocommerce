/**
 * External dependencies
 */
import { mockBrowserLocation } from '@poocommerce/internal-js-tests';
import { render, screen, fireEvent } from '@testing-library/react';
import { recordEvent } from '@poocommerce/tracks';
import { TaskType } from '@poocommerce/data';

/**
 * Internal dependencies
 */
import { Shipping, hasInstallableSlug } from '../index';

const setHref = mockBrowserLocation( 'href' );

jest.mock( '@poocommerce/tracks', () => ( {
	recordEvent: jest.fn(),
} ) );

jest.mock( '@wordpress/data', () => ( {
	...jest.requireActual( '@wordpress/data' ),
	withSelect: () => ( Component: React.ComponentType ) => Component,
	withDispatch: () => ( Component: React.ComponentType ) => Component,
} ) );

jest.mock( '~/utils/features', () => ( {
	isFeatureEnabled: jest.fn(),
} ) );

describe( 'Shipping', () => {
	beforeEach( () => {
		jest.clearAllMocks();
	} );

	const props = {
		settings: {},
		shippingPartners: [],
		activePlugins: [],
		isJetpackConnected: false,
		countryCode: 'US',
		countryName: 'United States',
		isUpdateSettingsRequesting: false,
		onComplete: jest.fn(),
		task: { id: 'shipping' } as TaskType,
	};

	const usShippingPartner = {
		id: 'poocommerce-shipping',
		name: 'PooCommerce Shipping',
		slug: 'poocommerce-shipping',
	};

	const chileShippingPartner = {
		id: 'envia',
		name: 'Envia',
		slug: '',
	};

	it( 'should trigger event tasklist_shipping_visit_marketplace_click when clicking the PooCommerce Marketplace link', () => {
		render( <Shipping { ...props } /> );

		fireEvent.click( screen.getByText( 'the PooCommerce Marketplace' ) );

		expect( recordEvent ).toHaveBeenCalledWith(
			'tasklist_shipping_visit_marketplace_click',
			{}
		);
	} );

	it( 'should navigate to the marketplace when clicking the PooCommerce Marketplace link', async () => {
		const { isFeatureEnabled } = jest.requireMock( '~/utils/features' );
		( isFeatureEnabled as jest.Mock ).mockReturnValue( true );

		render( <Shipping { ...props } /> );

		fireEvent.click( screen.getByText( 'the PooCommerce Marketplace' ) );

		expect( setHref ).toHaveBeenCalledWith(
			expect.stringContaining(
				'admin.php?page=wc-admin&tab=extensions&path=/extensions&category=shipping'
			)
		);
	} );

	describe( 'connection flow', () => {
		const getConnectFrom = ( installedSlug?: string ) => {
			const component = new Shipping( {
				...props,
				shippingPartners: [
					usShippingPartner,
					{
						id: 'poocommerce-shipstation-integration',
						name: 'ShipStation',
						slug: 'poocommerce-shipstation-integration',
					},
				],
			} );
			component.state = { ...component.state, step: 'label_printing' };
			component.setState = ( update: Record< string, unknown > ) => {
				component.state = { ...component.state, ...update };
			};

			if ( installedSlug ) {
				component.onPartnerInstalled( installedSlug );
			}

			return component
				.getSteps()
				.find( ( step: { key: string } ) => step.key === 'connect' )
				.content.props.from;
		};

		it( 'asks WordPress.com for the PooCommerce Shipping flow after PooCommerce Shipping is installed', () => {
			expect( getConnectFrom( 'poocommerce-shipping' ) ).toBe(
				'poocommerce-shipping'
			);
		} );

		it( 'asks for no plugin-specific flow after another partner is installed', () => {
			expect(
				getConnectFrom( 'poocommerce-shipstation-integration' )
			).toBeUndefined();
		} );

		it( 'asks for no plugin-specific flow when no partner was installed', () => {
			expect( getConnectFrom() ).toBeUndefined();
		} );
	} );

	it( 'treats US shipping partners with slugs as installable', () => {
		expect( hasInstallableSlug( usShippingPartner ) ).toBe( true );
	} );

	it( 'treats Chile shipping partners without slugs as non-installable', () => {
		expect( hasInstallableSlug( chileShippingPartner ) ).toBe( false );
	} );

	it( 'treats missing slugs as non-installable partners', () => {
		expect( hasInstallableSlug( {} ) ).toBe( false );
	} );

	describe( 'shipping partner impression tracking', () => {
		it( 'should fire shipping_partner_impression when entering label_printing step with partners', () => {
			const shippingPartners = [
				{
					id: 'poocommerce-shipping',
					name: 'PooCommerce Shipping',
					slug: 'poocommerce-shipping',
				},
				{
					id: 'shipstation',
					name: 'ShipStation',
					slug: 'poocommerce-shipstation-integration',
				},
			];

			const component = new Shipping( {
				...props,
				shippingPartners,
			} );

			// Simulate componentDidMount
			component.setState = jest.fn();
			component.state = { ...component.state, step: 'store_location' };

			// Simulate stepping to label_printing
			component.componentDidUpdate(
				{ ...props, shippingPartners },
				{ step: 'rates' }
			);

			// Should not fire yet because step is store_location, not label_printing
			expect( recordEvent ).not.toHaveBeenCalledWith(
				'shipping_partner_impression',
				expect.anything()
			);

			// Now simulate the step being label_printing
			component.state = { ...component.state, step: 'label_printing' };
			component.componentDidUpdate(
				{ ...props, shippingPartners },
				{ step: 'rates' }
			);

			expect( recordEvent ).toHaveBeenCalledWith(
				'shipping_partner_impression',
				{
					context: 'tasklist',
					country: 'US',
					plugins:
						'poocommerce-shipping,poocommerce-shipstation-integration',
				}
			);
		} );

		it( 'should not fire shipping_partner_impression when there are no shipping partners', () => {
			( recordEvent as jest.Mock ).mockClear();

			const component = new Shipping( {
				...props,
				shippingPartners: [],
			} );

			component.setState = jest.fn();
			component.state = { ...component.state, step: 'label_printing' };

			component.componentDidUpdate(
				{ ...props, shippingPartners: [] },
				{ step: 'rates' }
			);

			expect( recordEvent ).not.toHaveBeenCalledWith(
				'shipping_partner_impression',
				expect.anything()
			);
		} );

		it( 'should only fire shipping_partner_impression once', () => {
			( recordEvent as jest.Mock ).mockClear();

			const shippingPartners = [
				{
					id: 'poocommerce-shipping',
					name: 'PooCommerce Shipping',
					slug: 'poocommerce-shipping',
				},
			];

			const component = new Shipping( {
				...props,
				shippingPartners,
			} );

			component.setState = jest.fn();
			component.state = { ...component.state, step: 'label_printing' };

			// First transition into label_printing
			component.componentDidUpdate(
				{ ...props, shippingPartners },
				{ step: 'rates' }
			);

			// Second transition (e.g., re-entering)
			component.componentDidUpdate(
				{ ...props, shippingPartners },
				{ step: 'rates' }
			);

			const impressionCalls = (
				recordEvent as jest.Mock
			 ).mock.calls.filter(
				( call ) => call[ 0 ] === 'shipping_partner_impression'
			);
			expect( impressionCalls ).toHaveLength( 1 );
		} );
	} );

	describe( 'recordInstallAndActivateEvents', () => {
		const shippingPartners = [
			{
				id: 'poocommerce-shipping',
				name: 'PooCommerce Shipping',
				slug: 'poocommerce-shipping',
			},
		];

		it( 'should fire both install and activate success events on success', () => {
			( recordEvent as jest.Mock ).mockClear();

			const component = new Shipping( {
				...props,
				shippingPartners,
				installedPlugins: [],
			} );

			component.recordInstallAndActivateEvents(
				'poocommerce-shipping',
				true
			);

			expect( recordEvent ).toHaveBeenCalledWith(
				'shipping_partner_install',
				{
					context: 'tasklist',
					country: 'US',
					plugins: 'poocommerce-shipping',
					selected_plugin: 'poocommerce-shipping',
					success: true,
				}
			);
			expect( recordEvent ).toHaveBeenCalledWith(
				'shipping_partner_activate',
				{
					context: 'tasklist',
					country: 'US',
					plugins: 'poocommerce-shipping',
					selected_plugin: 'poocommerce-shipping',
					success: true,
				}
			);
		} );

		it( 'should fire install failure only when plugin was not installed', () => {
			( recordEvent as jest.Mock ).mockClear();

			const component = new Shipping( {
				...props,
				shippingPartners,
				installedPlugins: [],
			} );

			component.recordInstallAndActivateEvents(
				'poocommerce-shipping',
				false
			);

			expect( recordEvent ).toHaveBeenCalledWith(
				'shipping_partner_install',
				{
					context: 'tasklist',
					country: 'US',
					plugins: 'poocommerce-shipping',
					selected_plugin: 'poocommerce-shipping',
					success: false,
				}
			);
			expect( recordEvent ).not.toHaveBeenCalledWith(
				'shipping_partner_activate',
				expect.anything()
			);
		} );

		it( 'should fire install success and activate failure when plugin was installed but activation failed', () => {
			( recordEvent as jest.Mock ).mockClear();

			const component = new Shipping( {
				...props,
				shippingPartners,
				installedPlugins: [ 'poocommerce-shipping' ],
			} );

			component.recordInstallAndActivateEvents(
				'poocommerce-shipping',
				false
			);

			expect( recordEvent ).toHaveBeenCalledWith(
				'shipping_partner_install',
				{
					context: 'tasklist',
					country: 'US',
					plugins: 'poocommerce-shipping',
					selected_plugin: 'poocommerce-shipping',
					success: true,
				}
			);
			expect( recordEvent ).toHaveBeenCalledWith(
				'shipping_partner_activate',
				{
					context: 'tasklist',
					country: 'US',
					plugins: 'poocommerce-shipping',
					selected_plugin: 'poocommerce-shipping',
					success: false,
				}
			);
		} );
	} );

	describe( 'getShippingPartnerTrackingProps', () => {
		it( 'should return correct tracking props', () => {
			const shippingPartners = [
				{
					id: 'poocommerce-shipping',
					name: 'PooCommerce Shipping',
					slug: 'poocommerce-shipping',
				},
				{
					id: 'shipstation',
					name: 'ShipStation',
					slug: 'poocommerce-shipstation-integration',
				},
			];

			const component = new Shipping( {
				...props,
				shippingPartners,
			} );

			const trackingProps = component.getShippingPartnerTrackingProps();
			expect( trackingProps ).toEqual( {
				context: 'tasklist',
				country: 'US',
				plugins:
					'poocommerce-shipping,poocommerce-shipstation-integration',
			} );
		} );

		it( 'should filter out partners without slugs', () => {
			const shippingPartners = [
				{
					id: 'poocommerce-shipping',
					name: 'PooCommerce Shipping',
					slug: 'poocommerce-shipping',
				},
				{
					id: 'envia',
					name: 'Envia',
					slug: '',
				},
			];

			const component = new Shipping( {
				...props,
				shippingPartners,
			} );

			const trackingProps = component.getShippingPartnerTrackingProps();
			expect( trackingProps ).toEqual( {
				context: 'tasklist',
				country: 'US',
				plugins: 'poocommerce-shipping',
			} );
		} );
	} );
} );
