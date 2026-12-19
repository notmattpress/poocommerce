/**
 * External dependencies
 */
import React from 'react';
import { __ } from '@wordpress/i18n';
import { Icon, check } from '@wordpress/icons';
import { VisuallyHidden } from '@wordpress/ui';

/**
 * Internal dependencies
 */
import type { ImporterStep } from '../hooks/use-importer-state';

interface StepDescriptor {
	id: ImporterStep;
	label: string;
}

interface StepperProps {
	currentStep: ImporterStep;
}

const STEPS: StepDescriptor[] = [
	{ id: 'upload', label: __( 'Upload', 'poocommerce' ) },
	{ id: 'mapping', label: __( 'Mapping', 'poocommerce' ) },
	{ id: 'import', label: __( 'Import', 'poocommerce' ) },
	{ id: 'summary', label: __( 'Summary', 'poocommerce' ) },
];

function statusFor(
	stepId: ImporterStep,
	currentStep: ImporterStep
): 'completed' | 'current' | 'upcoming' {
	const currentIndex = STEPS.findIndex( ( s ) => s.id === currentStep );
	const stepIndex = STEPS.findIndex( ( s ) => s.id === stepId );
	if ( stepIndex < currentIndex ) {
		return 'completed';
	}
	if ( stepIndex === currentIndex ) {
		return 'current';
	}
	return 'upcoming';
}

const Stepper: React.FC< StepperProps > = ( { currentStep } ) => (
	// Not redundant: Safari drops the list role of a list without markers.
	// eslint-disable-next-line jsx-a11y/no-redundant-roles
	<ol
		role="list"
		className="poocommerce-fulfillment-importer-stepper"
		aria-label={ __( 'Import steps', 'poocommerce' ) }
	>
		{ STEPS.map( ( step, index ) => {
			const status = statusFor( step.id, currentStep );
			return (
				<li
					key={ step.id }
					className={ `poocommerce-fulfillment-importer-stepper__step is-${ status }` }
					aria-current={ status === 'current' ? 'step' : undefined }
				>
					<span className="poocommerce-fulfillment-importer-stepper__bullet">
						{ status === 'completed' ? (
							<Icon icon={ check } size={ 16 } />
						) : (
							index + 1
						) }
					</span>
					<span className="poocommerce-fulfillment-importer-stepper__label">
						{ step.label }
					</span>
					{ /* The check icon is hidden from assistive tech. */ }
					{ status === 'completed' ? (
						<VisuallyHidden render={ <span /> }>
							{ ' ' }
							{ __( '(completed)', 'poocommerce' ) }
						</VisuallyHidden>
					) : null }
				</li>
			);
		} ) }
	</ol>
);

export default Stepper;
