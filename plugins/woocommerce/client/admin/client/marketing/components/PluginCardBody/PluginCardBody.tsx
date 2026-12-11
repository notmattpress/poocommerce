/**
 * External dependencies
 */
import clsx from 'clsx';
import { __, sprintf } from '@wordpress/i18n';
// eslint-disable-next-line @wordpress/use-recommended-components -- Keep the existing components styling; Marketing does not provide the @wordpress/ui theme tokens.
import { ExternalLink } from '@wordpress/components';
import type { JSX, ReactNode } from 'react';

/**
 * Internal dependencies
 */
import { CardBody } from '~/marketing/components';
import './PluginCardBody.scss';

type PluginCardBodyProps = {
	className?: string;
	icon: JSX.Element;
	name: string;

	/**
	 * PooCommerce's Pill component to be rendered beside the name.
	 */
	pills?: Array< JSX.Element >;

	description: ReactNode;
	button?: JSX.Element;
	learnMoreUrl?: string;
	onLearnMore?: () => void;
};

/**
 * Renders a CardBody layout component to display plugin info and button.
 */
export const PluginCardBody = ( {
	className,
	icon,
	name,
	pills,
	description,
	button,
	learnMoreUrl,
	onLearnMore,
}: PluginCardBodyProps ) => {
	return (
		<CardBody
			className={ clsx(
				'poocommerce_marketing_plugin_card_body',
				className,
				{
					'poocommerce_marketing_plugin_card_body--has-learn-more':
						!! learnMoreUrl,
				}
			) }
		>
			<div className="poocommerce_marketing_plugin_card_body__icon">
				{ icon }
			</div>
			<div className="poocommerce_marketing_plugin_card_body__details">
				<div className="poocommerce_marketing_plugin_card_body__details-name">
					{ name }
					{ pills }
				</div>
				<div className="poocommerce_marketing_plugin_card_body__details-description">
					{ description }
				</div>
				{ learnMoreUrl && (
					<p className="poocommerce_marketing_plugin_card_body__details-learn-more">
						<ExternalLink
							href={ learnMoreUrl }
							onClick={ onLearnMore }
						>
							<span aria-hidden="true">
								{ __( 'Learn more', 'poocommerce' ) }
							</span>
							<span className="screen-reader-text">
								{ sprintf(
									// translators: %s: The channel name.
									__( 'Learn more about %s', 'poocommerce' ),
									name
								) }
							</span>
						</ExternalLink>
					</p>
				) }
			</div>
			{ button }
		</CardBody>
	);
};
