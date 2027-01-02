/**
 * External dependencies
 */
import { useState, useEffect } from '@wordpress/element';

/**
 * External dependencies
 */
import { __ } from '@wordpress/i18n';
import { Card } from '@wordpress/ui';
import { Spinner } from '@poocommerce/components';
import { Text } from '@poocommerce/experimental';
import { WooHeaderPageTitle } from '@poocommerce/admin-layout';

type NoMatchReason = 'not-found' | 'access-denied';

const Loading = () => (
	<>
		<WooHeaderPageTitle>
			{ __( 'Loading…', 'poocommerce' ) }
		</WooHeaderPageTitle>
		<div className="poocommerce-layout__loading">
			<Spinner />
		</div>
	</>
);

const NoMatch = ( { reason = 'not-found' }: { reason?: NoMatchReason } ) => {
	// A denied page is already known to exist, so there is nothing to wait
	// for and the message can show right away.
	const [ isDelaying, setIsDelaying ] = useState(
		reason !== 'access-denied'
	);

	/*
	 * Delay for 3 seconds to wait if there are routing pages added after the
	 * initial routing pages to reduce the chance of flashing the error message
	 * on this page.
	 */
	useEffect( () => {
		const timerId = setTimeout( () => {
			setIsDelaying( false );
		}, 3000 );

		return () => {
			clearTimeout( timerId );
		};
	}, [] );

	if ( isDelaying ) {
		return <Loading />;
	}

	const message =
		reason === 'access-denied'
			? __(
					'You do not have permission to view this page. Ask a site administrator for help.',
					'poocommerce'
				)
			: __(
					'We couldn’t find that page. Check the address for a typo.',
					'poocommerce'
				);

	return (
		<div className="poocommerce-layout__no-match">
			<Card.Root className="poocommerce-layout__no-match-card">
				<Card.Content>
					<Text>{ message }</Text>
				</Card.Content>
			</Card.Root>
		</div>
	);
};

/**
 * Shown in place of a registered page the current user lacks the
 * capability to view.
 */
const AccessDenied = () => <NoMatch reason="access-denied" />;

/**
 * Shown in place of a registered page while the current user is still
 * loading, so the page waits for their capabilities instead of falling
 * through to "not found".
 */
const CheckingAccess = Loading;

export { NoMatch, AccessDenied, CheckingAccess };
